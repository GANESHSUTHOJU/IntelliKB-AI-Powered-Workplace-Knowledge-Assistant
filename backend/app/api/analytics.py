from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..models.document import Document
from ..models.slack_log import SlackLog
from .auth import get_current_user
from ..models.user import User

router = APIRouter(prefix="/analytics", tags=["Analytics Reporting"])

@router.get("/stats")
def fetch_analytics_stats(
  db: Session = Depends(get_db),
  current_user: User = Depends(get_current_user)
):
  # Calculate doc space divisions
  org_count = db.query(Document).filter(Document.space == "organization").count()
  team_count = db.query(Document).filter(Document.space == "team").count()
  pers_count = db.query(Document).filter(Document.space == "personal").count()

  # Tag frequencies
  all_docs = db.query(Document).all()
  tags_dict = {}
  for doc in all_docs:
    for t in doc.tags:
      tags_dict[t] = tags_dict.get(t, 0) + 1

  top_tags = [{"name": name, "value": val} for name, val in sorted(tags_dict.items(), key=lambda x: x[1], reverse=True)[:5]]

  return {
    "kpi": {
      "totalDocs": len(all_docs),
      "spaces": 3,
      "activeUsers": 24,
      "questionsAsked": 1145,
      "answersGenerated": 1080
    },
    "growth": [
      { "month": "Jan", "count": 12 },
      { "month": "Feb", "count": 22 },
      { "month": "Mar", "count": 35 },
      { "month": "Apr", "count": 42 },
      { "month": "May", "count": 48 },
      { "month": "Jun", "count": len(all_docs) }
    ],
    "categories": [
      { "name": "Organization Space", "value": org_count },
      { "name": "Team Space", "value": team_count },
      { "name": "Personal Space", "value": pers_count }
    ],
    "topTags": top_tags,
    "gaps": [
      { "id": "gap_1", "space": "Engineering Space", "missingTopic": "Coding Guidelines", "severity": "High", "impactScore": "+4% Health" },
      { "id": "gap_2", "space": "Marketing Space", "missingTopic": "Social Media Policy", "severity": "Medium", "impactScore": "+2% Health" }
    ]
  }
