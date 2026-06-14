from sqlalchemy import Column, Integer, String, Text
from ..core.database import Base

class SlackLog(Base):
  __tablename__ = "slack_logs"

  id = Column(Integer, primary_key=True, index=True)
  user_name = Column(String, nullable=False)
  channel = Column(String, nullable=False)
  query = Column(String, nullable=False)
  response = Column(Text, nullable=True)
  status = Column(String, default="Success") # Success, No Match, Error
  timestamp = Column(String, nullable=False)
