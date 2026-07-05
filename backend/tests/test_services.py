import pytest

from app.services.cleaner import canonicalize_url, make_content_hash, remove_tracking_params
from app.services.categorizer import categorize
from app.services.skill_extractor import extract_skills
from app.services.date_parser import parse_date


def test_remove_tracking_params():
    url = "https://example.com/job?utm_source=twitter&id=1"
    assert "utm_source" not in remove_tracking_params(url)
    assert "id=1" in remove_tracking_params(url)


def test_content_hash_stable():
    h1 = make_content_hash("Python Dev", "Acme", "greenhouse")
    h2 = make_content_hash("python dev", "acme", "greenhouse")
    assert h1 == h2


def test_categorize_ai():
    assert categorize("OpenAI releases new LLM model") == "AI/ML"


def test_extract_skills():
    skills = extract_skills("We need Python, SQL, and Docker experience")
    assert "Python" in skills
    assert "SQL" in skills


def test_parse_date():
    result = parse_date("2026-07-20")
    assert result is not None
    assert result.year == 2026
