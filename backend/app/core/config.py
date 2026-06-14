import os
from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# Load .env file from the backend directory
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "../../.env"))
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "../../../backend/.env"))

class Settings(BaseSettings):
  PROJECT_NAME: str = "IntelliKB API Gateway"
  API_V1_STR: str = "/api/v1"
  SECRET_KEY: str = os.getenv("SECRET_KEY", "ikb_super_secure_development_secret_key_2025")
  ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 Days
  
  # Database Configuration
  # Default to local SQLite file, override with PostgreSQL URI in production
  DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./intellikb.db")

  # Third Party AI & Indexing Integrations
  OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
  PINECONE_API_KEY: str = os.getenv("PINECONE_API_KEY", "")
  PINECONE_INDEX_NAME: str = os.getenv("PINECONE_INDEX_NAME", "intellikb-index")
  
  # Slack Integration
  SLACK_BOT_TOKEN: str = os.getenv("SLACK_BOT_TOKEN", "")
  SLACK_SIGNING_SECRET: str = os.getenv("SLACK_SIGNING_SECRET", "")
  FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:5173")

  # Google OAuth
  GOOGLE_CLIENT_ID: str = os.getenv("GOOGLE_CLIENT_ID", "")
  GOOGLE_CLIENT_SECRET: str = os.getenv("GOOGLE_CLIENT_SECRET", "")
  GOOGLE_REDIRECT_URI: str = os.getenv("GOOGLE_REDIRECT_URI", "http://localhost:8000/api/v1/oauth/google/callback")

  # GitHub OAuth
  GITHUB_CLIENT_ID: str = os.getenv("GITHUB_CLIENT_ID", "")
  GITHUB_CLIENT_SECRET: str = os.getenv("GITHUB_CLIENT_SECRET", "")
  GITHUB_REDIRECT_URI: str = os.getenv("GITHUB_REDIRECT_URI", "http://localhost:8000/api/v1/oauth/github/callback")

  model_config = {
    "env_file": "backend/.env",
    "env_file_encoding": "utf-8",
    "case_sensitive": True,
  }

settings = Settings()
