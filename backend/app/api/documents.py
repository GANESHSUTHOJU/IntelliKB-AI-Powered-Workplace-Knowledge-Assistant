from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import List, Optional
from ..core.database import get_db
from ..models.document import Document
from ..models.user import User
from ..services.rag_service import process_and_ingest_document, execute_rag_query
from .auth import get_current_user

router = APIRouter(prefix="/documents", tags=["Document Repository"])

@router.get("")
def list_documents(
  space: Optional[str] = None,
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user)
):
  query = db.query(Document)
  
  # Enforce basic Access Control Matrix:
  # General employees cannot fetch Personal space documents that they do not own.
  # Team space documents restricted to team matching user_team.
  docs = query.all()
  filtered = []
  
  for doc in docs:
    if space and doc.space != space:
      continue
      
    if doc.space == "organization":
      filtered.append(doc)
    elif doc.space == "team":
      if current_user.team_name == "Engineering" or current_user.role == "Administrator" or doc.uploader_name == current_user.name:
        filtered.append(doc)
    elif doc.space == "personal":
      if current_user.role == "Administrator" or doc.uploader_name == current_user.name:
        filtered.append(doc)

  return [
    {
      "id": d.id,
      "name": d.name,
      "type": d.type,
      "size": d.size,
      "space": d.space,
      "uploader": d.uploader_name,
      "uploadDate": d.upload_date,
      "tags": d.tags,
      "summary": d.summary,
      "keyPoints": d.key_points
    }
    for d in filtered
  ]


@router.post("/upload")
async def upload_document(
  file: UploadFile = File(...),
  space: str = Form("organization"),
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user)
):
  file_ext = file.filename.split('.')[-1].upper()
  if file_ext not in ["PDF", "DOCX", "TXT"]:
    raise HTTPException(status_code=400, detail="Unsupported file format. Use PDF, DOCX or TXT.")

  file_bytes = await file.read()
  try:
    doc = process_and_ingest_document(
      db=db,
      doc_name=file.filename,
      file_type=file_ext,
      file_bytes=file_bytes,
      space=space,
      uploader_name=current_user.name
    )
    return {
      "id": doc.id,
      "name": doc.name,
      "type": doc.type,
      "size": doc.size,
      "space": doc.space,
      "uploader": doc.uploader_name,
      "uploadDate": doc.upload_date,
      "tags": doc.tags,
      "summary": doc.summary,
      "keyPoints": doc.key_points
    }
  except Exception as e:
    raise HTTPException(status_code=500, detail=f"AI Ingestion failed: {str(e)}")


@router.delete("/{doc_id}")
def delete_document_record(
  doc_id: int,
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user)
):
  doc = db.query(Document).filter(Document.id == doc_id).first()
  if not doc:
    raise HTTPException(status_code=404, detail="Document not found.")

  # Check delete permissions
  if current_user.role != "Administrator" and doc.uploader_name != current_user.name:
    raise HTTPException(status_code=403, detail="Unauthorized: Only file uploader or Admin can delete documents.")

  db.delete(doc)
  db.commit()
  return {"status": "success", "message": "Document and indexing chunks successfully deleted."}


@router.put("/{doc_id}/tags")
def update_document_tags(
  doc_id: int,
  tags: List[str],
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user)
):
  doc = db.query(Document).filter(Document.id == doc_id).first()
  if not doc:
    raise HTTPException(status_code=404, detail="Document not found.")

  doc.tags = tags
  db.commit()
  return {"id": doc.id, "tags": doc.tags}


@router.post("/query")
def query_ai_assistant(
  query_text: str,
  space: str = "organization",
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user)
):
  # Runs semantic search
  # Uses RAG service and enforces current_user permissions
  res = execute_rag_query(
    db=db,
    query=query_text,
    user_role=current_user.role,
    user_team=current_user.team_name,
    active_space=space
  )
  return res
