from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.scrapers.base import BaseScraper
from app.services.hackathon_service import upsert_hackathon


# Expanded curated events — global + India-focused
STATIC_EVENTS = [
    {
        "name": "HackMIT 2026",
        "organizer": "MIT",
        "url": "https://hackmit.org",
        "mode": "offline",
        "location": "Cambridge, MA, USA",
        "start_date": datetime(2026, 9, 19, tzinfo=timezone.utc),
        "end_date": datetime(2026, 9, 21, tzinfo=timezone.utc),
        "prize_text": "Multiple tracks",
        "description": "Annual hackathon at MIT",
    },
    {
        "name": "ETHIndia 2026",
        "organizer": "ETHGlobal",
        "url": "https://ethindia.co",
        "mode": "offline",
        "location": "Bengaluru, India",
        "start_date": datetime(2026, 11, 28, tzinfo=timezone.utc),
        "end_date": datetime(2026, 11, 30, tzinfo=timezone.utc),
        "prize_text": "$100k+ prize pool",
        "description": "India's largest Ethereum hackathon",
    },
    {
        "name": "Smart India Hackathon 2026",
        "organizer": "Government of India",
        "url": "https://sih.gov.in",
        "mode": "hybrid",
        "location": "India",
        "start_date": datetime(2026, 8, 1, tzinfo=timezone.utc),
        "prize_text": "National level",
        "description": "World's biggest open innovation model",
    },
    {
        "name": "Hack the North 2026",
        "organizer": "University of Waterloo",
        "url": "https://hackthenorth.com",
        "mode": "hybrid",
        "location": "Waterloo, Canada",
        "start_date": datetime(2026, 9, 12, tzinfo=timezone.utc),
        "end_date": datetime(2026, 9, 14, tzinfo=timezone.utc),
        "description": "Canada's biggest hackathon",
    },
    {
        "name": "HackGT 2026",
        "organizer": "Georgia Tech",
        "url": "https://hack.gt",
        "mode": "offline",
        "location": "Atlanta, GA, USA",
        "start_date": datetime(2026, 10, 3, tzinfo=timezone.utc),
        "end_date": datetime(2026, 10, 5, tzinfo=timezone.utc),
        "description": "Georgia Tech's flagship hackathon",
    },
    {
        "name": "HackNYU 2026",
        "organizer": "NYU",
        "url": "https://hacknyu.org",
        "mode": "offline",
        "location": "New York, NY, USA",
        "start_date": datetime(2026, 2, 14, tzinfo=timezone.utc),
        "end_date": datetime(2026, 2, 16, tzinfo=timezone.utc),
        "description": "NYU annual hackathon",
    },
    {
        "name": "InOut 2026",
        "organizer": "Devfolio",
        "url": "https://inout.io",
        "mode": "online",
        "location": "India",
        "start_date": datetime(2026, 10, 10, tzinfo=timezone.utc),
        "end_date": datetime(2026, 10, 12, tzinfo=timezone.utc),
        "prize_text": "₹ prizes + swag",
        "description": "India's popular online hackathon by Devfolio",
    },
    {
        "name": "HackCBS 2026",
        "organizer": "Columbia Business School",
        "url": "https://hackcbs.tech",
        "mode": "offline",
        "location": "New Delhi, India",
        "start_date": datetime(2026, 11, 7, tzinfo=timezone.utc),
        "end_date": datetime(2026, 11, 9, tzinfo=timezone.utc),
        "description": "Major Delhi NCR hackathon",
    },
]


class StaticListScraper(BaseScraper):
    source_name = "static_list"
    module = "hackathons"

    def fetch(self) -> list[dict]:
        return [{**event, "source_name": self.source_name} for event in STATIC_EVENTS]

    def save_item(self, item: dict) -> str:
        return upsert_hackathon(self.db, item)
