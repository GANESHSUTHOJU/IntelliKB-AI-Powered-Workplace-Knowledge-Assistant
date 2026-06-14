import json
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Table
from sqlalchemy.orm import relationship
from ..core.database import Base

class Document(Base):
  __tablename__ = "documents"

  id = Column(Integer, primary_key=True, index=True)
  name = Column(String, index=True, nullable=False)
  type = Column(String, nullable=False) # PDF, DOCX, TXT, URL, Slack Thread
  size = Column(String, nullable=False)
  space = Column(String, default="organization") # personal, team, organization
  uploader_name = Column(String, nullable=False)
  upload_date = Column(String, nullable=False)
  summary = Column(Text, nullable=True)
  content = Column(Text, nullable=True)
  
  # Comma-separated tags string
  tags_str = Column(String, default="")
  
  # JSON-serialized list of key bullet points
  key_points_json = Column(Text, default="[]")

  chunks = relationship("DocumentChunk", back_populates="document", cascade="all, delete-orphan")

  @property
  def tags(self):
    return [t.strip() for t in self.tags_str.split(",") if t.strip()] if self.tags_str else []

  @tags.setter
  def tags(self, value_list):
    self.tags_str = ",".join(value_list) if value_list else ""

  @property
  def key_points(self):
    try:
      return json.loads(self.key_points_json)
    except:
      return []

  @key_points.setter
  def key_points(self, val_list):
    self.key_points_json = json.dumps(val_list) if val_list else "[]"


class DocumentChunk(Base):
  __tablename__ = "document_chunks"

  id = Column(Integer, primary_key=True, index=True)
  document_id = Column(Integer, ForeignKey("documents.id", ondelete="CASCADE"), nullable=False)
  chunk_index = Column(Integer, nullable=False)
  vector_id = Column(String, index=True, nullable=True) # Pinecone vector hash ID
  content_text = Column(Text, nullable=False)
  page_number = Column(Integer, default=1)

  document = relationship("Document", back_populates="chunks")
