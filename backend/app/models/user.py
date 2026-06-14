from sqlalchemy import Column, Integer, String, Boolean
from ..core.database import Base

class User(Base):
  __tablename__ = "users"

  id = Column(Integer, primary_key=True, index=True)
  email = Column(String, unique=True, index=True, nullable=False)
  name = Column(String, nullable=False)
  role = Column(String, default="Developer") # Administrator, HR Manager, Developer
  team_name = Column(String, default="Engineering") # Engineering, Human Resources, Finance, etc.
  hashed_password = Column(String, nullable=False)
  is_active = Column(Boolean, default=True)
