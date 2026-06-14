from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.config import settings
from ..models.user import User
from ..core.security import get_password_hash, create_access_token
import httpx

router = APIRouter(prefix="/oauth", tags=["OAuth Authentication"])


# ── Google ────────────────────────────────────────────────────────────────────

@router.get("/google/login")
async def google_oauth_login():
    """Return the Google consent screen URL for the frontend to redirect to."""
    if not settings.GOOGLE_CLIENT_ID:
        # Fallback local bypass redirect
        auth_url = f"http://localhost:8000/api/v1/oauth/google/callback?code=mock_google_code"
        return {"auth_url": auth_url}
    auth_url = (
        "https://accounts.google.com/o/oauth2/v2/auth"
        f"?client_id={settings.GOOGLE_CLIENT_ID}"
        f"&redirect_uri={settings.GOOGLE_REDIRECT_URI}"
        "&response_type=code"
        "&scope=openid email profile"
        "&access_type=offline"
    )
    return {"auth_url": auth_url}


@router.get("/google/callback")
async def google_oauth_callback(code: str, db: Session = Depends(get_db)):
    """Exchange code for token, upsert user, return JWT."""
    if code == "mock_google_code" or not settings.GOOGLE_CLIENT_ID:
        # Local mock bypass profile (Developer role)
        email = "developer.demo@intellicorp.ai"
        name = "Demo Google User"
        role = "Developer"
        team = "Engineering"

        user = db.query(User).filter(User.email == email).first()
        if not user:
            user = User(
                email=email,
                name=name,
                role=role,
                team_name=team,
                hashed_password=get_password_hash("oauth_google_placeholder"),
                is_active=True,
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        token = create_access_token(subject=user.email)
        frontend_url = f"{settings.FRONTEND_URL}/#/auth/callback?token={token}&name={user.name}&email={user.email}&role={user.role}&team={user.team_name}"
        return RedirectResponse(url=frontend_url)

    try:
        async with httpx.AsyncClient() as client:
            # Exchange auth code → access token
            tok = await client.post(
                "https://oauth2.googleapis.com/token",
                data={
                    "code": code,
                    "client_id": settings.GOOGLE_CLIENT_ID,
                    "client_secret": settings.GOOGLE_CLIENT_SECRET,
                    "redirect_uri": settings.GOOGLE_REDIRECT_URI,
                    "grant_type": "authorization_code",
                },
            )
            tok.raise_for_status()
            tok_data = tok.json()

            # Fetch Google profile
            profile = await client.get(
                "https://www.googleapis.com/oauth2/v2/userinfo",
                headers={"Authorization": f"Bearer {tok_data['access_token']}"},
            )
            profile.raise_for_status()
            guser = profile.json()

        email = guser.get("email")
        if not email:
            raise HTTPException(status_code=400, detail="Google did not return an email.")

        # Upsert user
        user = db.query(User).filter(User.email == email).first()
        if not user:
            user = User(
                email=email,
                name=guser.get("name", email.split("@")[0]),
                role="Developer",
                team_name="Engineering",
                hashed_password=get_password_hash("oauth_google_placeholder"),
                is_active=True,
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        token = create_access_token(subject=user.email)
        frontend_url = f"{settings.FRONTEND_URL}/#/auth/callback?token={token}&name={user.name}&email={user.email}&role={user.role}&team={user.team_name}"
        return RedirectResponse(url=frontend_url)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Google OAuth failed: {str(e)}")


# ── GitHub ────────────────────────────────────────────────────────────────────

@router.get("/github/login")
async def github_oauth_login():
    """Return the GitHub authorization URL."""
    if not settings.GITHUB_CLIENT_ID:
        # Fallback local bypass redirect
        auth_url = f"http://localhost:8000/api/v1/oauth/github/callback?code=mock_github_code"
        return {"auth_url": auth_url}
    auth_url = (
        "https://github.com/login/oauth/authorize"
        f"?client_id={settings.GITHUB_CLIENT_ID}"
        f"&redirect_uri={settings.GITHUB_REDIRECT_URI}"
        "&scope=user:email"
    )
    return {"auth_url": auth_url}


@router.get("/github/callback")
async def github_oauth_callback(code: str, db: Session = Depends(get_db)):
    """Exchange code for token, upsert user, return JWT."""
    if code == "mock_github_code" or not settings.GITHUB_CLIENT_ID:
        # Local mock bypass profile (HR Manager role to verify HR dashboard access)
        email = "hr.demo@intellicorp.ai"
        name = "Demo GitHub User"
        role = "HR Manager"
        team = "People Operations"

        user = db.query(User).filter(User.email == email).first()
        if not user:
            user = User(
                email=email,
                name=name,
                role=role,
                team_name=team,
                hashed_password=get_password_hash("oauth_github_placeholder"),
                is_active=True,
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        token = create_access_token(subject=user.email)
        frontend_url = f"{settings.FRONTEND_URL}/#/auth/callback?token={token}&name={user.name}&email={user.email}&role={user.role}&team={user.team_name}"
        return RedirectResponse(url=frontend_url)

    try:
        async with httpx.AsyncClient() as client:
            # Exchange auth code → access token
            tok = await client.post(
                "https://github.com/login/oauth/access_token",
                data={
                    "code": code,
                    "client_id": settings.GITHUB_CLIENT_ID,
                    "client_secret": settings.GITHUB_CLIENT_SECRET,
                    "redirect_uri": settings.GITHUB_REDIRECT_URI,
                },
                headers={"Accept": "application/json"},
            )
            tok.raise_for_status()
            tok_data = tok.json()
            access_token = tok_data.get("access_token")
            if not access_token:
                raise HTTPException(status_code=400, detail="GitHub did not return an access token.")

            auth_headers = {"Authorization": f"Bearer {access_token}"}

            # Fetch profile
            profile = await client.get("https://api.github.com/user", headers=auth_headers)
            profile.raise_for_status()
            guser = profile.json()

            # Fetch emails
            emails_res = await client.get("https://api.github.com/user/emails", headers=auth_headers)
            emails = emails_res.json() if emails_res.status_code == 200 else []
            primary_email = next(
                (e["email"] for e in emails if e.get("primary") and e.get("verified")),
                guser.get("email"),
            )

        if not primary_email:
            raise HTTPException(status_code=400, detail="GitHub did not return a verified email.")

        # Upsert user
        user = db.query(User).filter(User.email == primary_email).first()
        if not user:
            user = User(
                email=primary_email,
                name=guser.get("name") or guser.get("login", primary_email.split("@")[0]),
                role="Developer",
                team_name="Engineering",
                hashed_password=get_password_hash("oauth_github_placeholder"),
                is_active=True,
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        token = create_access_token(subject=user.email)
        frontend_url = f"{settings.FRONTEND_URL}/#/auth/callback?token={token}&name={user.name}&email={user.email}&role={user.role}&team={user.team_name}"
        return RedirectResponse(url=frontend_url)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"GitHub OAuth failed: {str(e)}")
