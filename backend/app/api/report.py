from fastapi import APIRouter, Depends
from pydantic import BaseModel, HttpUrl
from typing import Optional
from datetime import datetime

from app.db.session import get_session
from app.db.models import ScamReport


router = APIRouter()


class ReportRequest(BaseModel):
    url: HttpUrl
    description: str
    evidence: Optional[str] = None  # could be base64 or link
    category: Optional[str] = None


class ReportResponse(BaseModel):
    report_id: int
    status: str
    created_at: datetime


@router.post("/report-scam", response_model=ReportResponse)
async def report_scam(
    payload: ReportRequest, session=Depends(get_session)
) -> ReportResponse:
    report = ScamReport(
        url=str(payload.url),
        description=payload.description,
        evidence=payload.evidence,
        category=payload.category or "unspecified",
    )
    session.add(report)
    session.commit()
    session.refresh(report)

    return ReportResponse(
        report_id=report.id,
        status="filed",
        created_at=report.created_at,
    )

