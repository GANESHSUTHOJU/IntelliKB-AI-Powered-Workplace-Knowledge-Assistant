import hmac
import hashlib
import time
import requests
from fastapi import HTTPException
from ..core.config import settings


class SlackBotService:

  # ── Signature Verification ──────────────────────────────────────────────────
  @staticmethod
  def verify_slack_signature(timestamp: str, signature: str, body: bytes) -> bool:
    """Verify the request actually came from Slack (prevents spoofing)."""
    try:
      if abs(time.time() - int(timestamp)) > 60 * 5:
        raise HTTPException(status_code=400, detail="Outdated Slack timestamp.")
    except ValueError:
      raise HTTPException(status_code=400, detail="Invalid timestamp.")

    if not settings.SLACK_SIGNING_SECRET:
      # Dev mode — skip verification if no secret configured
      return True

    sig_base = f"v0:{timestamp}:".encode("utf-8") + body
    expected = "v0=" + hmac.new(
      settings.SLACK_SIGNING_SECRET.strip().encode("utf-8"),
      sig_base,
      hashlib.sha256,
    ).hexdigest()

    if not hmac.compare_digest(expected, signature):
      raise HTTPException(status_code=400, detail="Slack signature mismatch.")

    return True

  # ── Send Message Back to Slack ───────────────────────────────────────────────
  @staticmethod
  def post_message(channel: str, blocks: list, fallback_text: str = "IntelliKB Response") -> bool:
    """
    Send a Block Kit message back to a Slack channel using chat.postMessage.
    Requires SLACK_BOT_TOKEN (xoxb-...) in .env
    """
    if not settings.SLACK_BOT_TOKEN:
      print("[SlackBot] SLACK_BOT_TOKEN not set — skipping message send.")
      return False

    try:
      response = requests.post(
        "https://slack.com/api/chat.postMessage",
        headers={
          "Authorization": f"Bearer {settings.SLACK_BOT_TOKEN.strip()}",
          "Content-Type": "application/json",
        },
        json={
          "channel": channel,
          "text": fallback_text,
          "blocks": blocks,
        },
        timeout=10,
      )
      data = response.json()
      if not data.get("ok"):
        print(f"[SlackBot] chat.postMessage failed: {data.get('error', 'unknown error')}")
        return False
      return True
    except Exception as e:
      print(f"[SlackBot] Failed to post message: {e}")
      return False

  # ── Build Block Kit Message ──────────────────────────────────────────────────
  @staticmethod
  def build_blocks(answer: str, source: str, page: str, confidence: str, context: str) -> list:
    """Build a rich Slack Block Kit message layout."""
    blocks = [
      {
        "type": "header",
        "text": {
          "type": "plain_text",
          "text": "🤖 IntelliKB Answer",
          "emoji": True,
        },
      },
      {
        "type": "section",
        "text": {
          "type": "mrkdwn",
          "text": answer,
        },
      },
    ]

    if source != "N/A":
      blocks.append({"type": "divider"})
      blocks.append({
        "type": "context",
        "elements": [
          {
            "type": "mrkdwn",
            "text": (
              f"📂 *Source:* `{source}`  |  "
              f"📄 *Page:* {page}  |  "
              f"🎯 *Confidence:* `{confidence}`"
            ),
          }
        ],
      })
      if context and len(context) > 10:
        blocks.append({
          "type": "section",
          "text": {
            "type": "mrkdwn",
            "text": f"_\"{context[:200]}...\"_",
          },
        })
    else:
      blocks.append({"type": "divider"})
      blocks.append({
        "type": "context",
        "elements": [
          {
            "type": "mrkdwn",
            "text": "⚠️ No matching documents found with sufficient confidence.",
          }
        ],
      })

    return blocks


slack_bot_service = SlackBotService()
