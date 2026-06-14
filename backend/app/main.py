# Patch passlib/bcrypt incompatibility in modern Python/Bcrypt versions
try:
  import bcrypt
  if not hasattr(bcrypt, "__about__"):
    class About:
      __version__ = getattr(bcrypt, "__version__", "4.0.0")
    bcrypt.__about__ = About()
except ImportError:
  pass

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .core.database import engine, Base
from .api import auth, documents, slack, analytics, seeding, oauth

# Auto create database tables on startup (perfect forSQLite / local testing)
Base.metadata.create_all(bind=engine)

app = FastAPI(
  title=settings.PROJECT_NAME,
  version="1.0.0",
  openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS Configuration
# Enables the React dev server (port 5173) to securely query the API (port 8000)
app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"], # In production, restrict to specific domains
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

# Register routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(documents.router, prefix=settings.API_V1_STR)
app.include_router(slack.router, prefix=settings.API_V1_STR)
app.include_router(analytics.router, prefix=settings.API_V1_STR)
app.include_router(seeding.router, prefix=settings.API_V1_STR)
app.include_router(oauth.router, prefix=settings.API_V1_STR)

@app.get("/")
def read_root():
  return {"message": "IntelliKB API Gateway is operational. Access endpoints via /api/v1."}
