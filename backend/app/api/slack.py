import json
import time
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..models.slack_log import SlackLog
from ..services.rag_service import execute_rag_query
from ..services.slack_bot import slack_bot_service
from .auth import get_current_user
from ..models.user import User

router = APIRouter(prefix="/slack", tags=["Slack Bot Integration"])


@router.post("/events")
async def slack_webhook_receiver(request: Request, db: Session = Depends(get_db)):
  body = await request.body()

  # Parse JSON payload
  try:
    payload = json.loads(body.decode("utf-8"))
  except Exception:
    raise HTTPException(status_code=400, detail="Invalid JSON payload.")

  # ── Step 1: Slack URL Verification Challenge (one-time setup) ──────────────
  if payload.get("type") == "url_verification":
    return {"challenge": payload.get("challenge")}

  # ── Step 2: Verify Request Signature ──────────────────────────────────────
  headers   = request.headers
  timestamp = headers.get("X-Slack-Request-Timestamp", "")
  signature = headers.get("X-Slack-Signature", "")
  if timestamp and signature:
    slack_bot_service.verify_slack_signature(timestamp, signature, body)

  # ── Step 3: Handle Event ───────────────────────────────────────────────────
  event      = payload.get("event", {})
  event_type = event.get("type", "")
  bot_id     = event.get("bot_id")       # Ignore our own bot messages

  # Only process human messages or direct @mentions — never bot echoes
  should_process = (
    event_type in ("app_mention", "message")
    and not bot_id
    and event.get("subtype") is None   # ignore joins, edits, etc.
  )

  if should_process:
    user_id  = event.get("user", "unknown_user")
    raw_text = event.get("text", "").strip()
    channel  = event.get("channel", "general")

    # Strip the bot mention tag if present e.g. "<@U123456> what is leave policy?"
    query = raw_text
    if raw_text.startswith("<@"):
      query = raw_text.split(">", 1)[-1].strip()

    if not query:
      return {"status": "ignored — empty query"}

    # ── Run RAG Query ────────────────────────────────────────────────────────
    res = execute_rag_query(
      db,
      query,
      user_role="Developer",
      user_team="Engineering",
      active_space="organization",
    )

    # ── Build Slack Block Kit Message ────────────────────────────────────────
    blocks = slack_bot_service.build_blocks(
      answer=res["answer"],
      source=res["source"],
      page=str(res["page"]),
      confidence=res["confidence"],
      context=res["retrievedContext"],
    )

    # ── Post Reply Back to Slack ─────────────────────────────────────────────
    slack_bot_service.post_message(
      channel=channel,
      blocks=blocks,
      fallback_text=res["answer"],
    )

    # ── Log to Database ──────────────────────────────────────────────────────
    log_entry = SlackLog(
      user_name=user_id,
      channel=channel,
      query=query,
      response=res["answer"],
      status="Success" if res["confidence"] != "0%" else "No Match",
      timestamp=time.strftime("%Y-%m-%d %H:%M"),
    )
    db.add(log_entry)
    db.commit()

    return {"status": "ok", "message_sent": True, "blocks": blocks}

  return {"status": "ignored"}


@router.get("/logs")
def list_slack_logs(
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user),
):
  logs = db.query(SlackLog).order_by(SlackLog.id.desc()).limit(15).all()
  return [
    {
      "id": l.id,
      "user": l.user_name,
      "channel": l.channel,
      "query": l.query,
      "response": l.response,
      "status": l.status,
      "timestamp": l.timestamp,
    }
    for l in logs
  ]
