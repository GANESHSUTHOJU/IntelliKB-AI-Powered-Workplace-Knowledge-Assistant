from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.security import get_password_hash
from ..models.user import User
from ..models.document import Document, DocumentChunk
from ..models.slack_log import SlackLog
from ..utils.mock_bootstrap_data import BOOTSTRAP_DOCUMENTS, BOOTSTRAP_USERS

router = APIRouter(prefix="/seeding", tags=["Database Bootstrapping"])

@router.post("/bootstrap")
def bootstrap_database(db: Session = Depends(get_db)):
  try:
    # 1. Clear existing database for clean seeding
    db.query(DocumentChunk).delete()
    db.query(Document).delete()
    db.query(User).delete()
    db.query(SlackLog).delete()
    db.commit()

    # 2. Seed Users
    for u_data in BOOTSTRAP_USERS:
      db_user = User(
        email=u_data["email"],
        name=u_data["name"],
        role=u_data["role"],
        team_name=u_data["team"],
        hashed_password=get_password_hash("password123"), # Standard development password
        is_active=True
      )
      db.add(db_user)
    
    # 3. Seed Documents & Chunks
    for doc in BOOTSTRAP_DOCUMENTS:
      db_doc = Document(
        name=doc["name"],
        type=doc["type"],
        size=doc["size"],
        space=doc["space"],
        uploader_name=doc["uploader"],
        upload_date=doc["uploadDate"],
        summary=doc["summary"],
        content=doc["content"]
      )
      db_doc.tags = doc["tags"]
      db_doc.key_points = doc["keyPoints"]
      db.add(db_doc)
      db.commit()
      db.refresh(db_doc)

      # Chunk content
      paragraphs = [p.strip() for p in doc["content"].split("\n") if p.strip()]
      if not paragraphs:
        paragraphs = [doc["content"]]
      
      for idx, para in enumerate(paragraphs):
        db_chunk = DocumentChunk(
          document_id=db_doc.id,
          chunk_index=idx,
          content_text=para,
          page_number=(idx // 2) + 1
        )
        db.add(db_chunk)
    
    db.commit()
    return {"status": "success", "message": "Database successfully seeded with 3 users and 50 documents."}
  except Exception as e:
    db.rollback()
    raise HTTPException(status_code=500, detail=f"Database seeding failed: {str(e)}")
