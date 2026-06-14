# Slack Bot Setup — Step by Step

## What You Need From Slack (2 values only)

### 1. SLACK_BOT_TOKEN
- Go to: https://api.slack.com/apps
- Click your app → left sidebar → **OAuth & Permissions**
- If you see "Install to Workspace" button → click it first
- Then copy the **Bot User OAuth Token** — starts with `xoxb-`

### 2. SLACK_SIGNING_SECRET  
- Go to: https://api.slack.com/apps
- Click your app → left sidebar → **Basic Information**
- Scroll to **App Credentials** section
- Click **Show** next to Signing Secret → copy it

---

## Paste Both Into backend/.env

```
SLACK_BOT_TOKEN=xoxb-YOUR-TOKEN-HERE
SLACK_SIGNING_SECRET=YOUR-SECRET-HERE
```

---

## Bot Permissions Required (OAuth & Permissions → Scopes)

Add these under **Bot Token Scopes**:
- `app_mentions:read`
- `chat:write`
- `channels:history`
- `im:history`
- `im:read`

---

## Connect Webhook (Event Subscriptions)

1. Left sidebar → **Event Subscriptions** → toggle ON
2. Request URL: `https://YOUR-NGROK-URL/api/v1/slack/events`
3. Subscribe to bot events:
   - `app_mention`
   - `message.im`
4. Save Changes

---

## Run ngrok to expose local backend

```bash
ngrok http 8000
```
Copy the https URL and use it as your Request URL above.

---

## Test It

In any Slack channel where the bot is added:
```
@IntelliKB what is the leave policy?
```
The bot will reply with an AI answer + document citations.
