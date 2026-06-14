from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import jwt, JWTError
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.security import verify_password, create_access_token, ALGORITHM
from ..core.config import settings
from ..models.user import User

router = APIRouter(prefix="/auth", tags=["User Authentication"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

def get_current_user(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)) -> User:
  credentials_exception = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Could not validate credentials.",
    headers={"WWW-Authenticate": "Bearer"},
  )
  try:
    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[ALGORITHM])
    email: str = payload.get("sub")
    if email is None:
      raise credentials_exception
  except JWTError:
    raise credentials_exception
  
  user = db.query(User).filter(User.email == email).first()
  if user is None:
    raise credentials_exception
  return user


@router.post("/login")
def login(db: Session = Depends(get_db), form_data: OAuth2PasswordRequestForm = Depends()):
  user = db.query(User).filter(User.email == form_data.username).first()
  if not user or not verify_password(form_data.password, user.hashed_password):
    raise HTTPException(
      status_code=status.HTTP_400_BAD_REQUEST,
      detail="Incorrect email or password."
    )
  
  access_token = create_access_token(subject=user.email)
  return {
    "access_token": access_token,
    "token_type": "bearer",
    "user": {
      "id": user.id,
      "email": user.email,
      "name": user.name,
      "role": user.role,
      "team": user.team_name
    }
  }


@router.get("/me")
def read_users_me(current_user: User = Depends(get_current_user)):
  return {
    "id": current_user.id,
    "email": current_user.email,
    "name": current_user.name,
    "role": current_user.role,
    "team": current_user.team_name
  }
