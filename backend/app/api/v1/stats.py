from typing import Annotated

from fastapi import APIRouter, Depends, Header, HTTPException, Query
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.config import get_settings
from app.database import get_db
from app.models import Article, Hackathon, Job, ScrapeRun, Source, UserAction
from app.schemas import (
    ArticleResponse,
    HackathonResponse,
    JobResponse,
    PaginatedResponse,
    ScrapeRunResponse,
    StatsResponse,
    UserActionCreate,
    UserActionResponse,
)

router = APIRouter()


def verify_admin(x_admin_password: Annotated[str | None, Header()] = None) -> None:
    settings = get_settings()
    if x_admin_password != settings.admin_password:
        raise HTTPException(status_code=401, detail="Invalid admin password")


@router.get("/stats", response_model=StatsResponse)
def get_stats(db: Session = Depends(get_db)) -> StatsResponse:
    last_run = db.scalar(select(func.max(ScrapeRun.finished_at)))
    failed = db.scalar(
        select(func.count(Source.id)).where(Source.consecutive_failures > 0)
    ) or 0
    return StatsResponse(
        total_jobs=db.scalar(select(func.count(Job.id)).where(Job.status == "active")) or 0,
        total_articles=db.scalar(select(func.count(Article.id))) or 0,
        total_hackathons=db.scalar(
            select(func.count(Hackathon.id)).where(Hackathon.status == "active")
        ) or 0,
        last_scrape_at=last_run,
        failed_sources=failed,
    )


@router.get("/scrape-runs", response_model=list[ScrapeRunResponse], dependencies=[Depends(verify_admin)])
def list_scrape_runs(db: Session = Depends(get_db), limit: int = 50) -> list[ScrapeRunResponse]:
    runs = db.scalars(select(ScrapeRun).order_by(ScrapeRun.started_at.desc()).limit(limit)).all()
    return [ScrapeRunResponse.model_validate(r) for r in runs]
