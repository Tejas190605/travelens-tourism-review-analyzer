import pytest
from app.core.config import Settings
from app.core.security import hash_password


def test_production_config_rejects_default_secret():
    with pytest.raises(ValueError, match="SECRET_KEY"):
        Settings(ENVIRONMENT="production")


def test_register_rejects_password_over_72_bytes(client):
    response = client.post(
        "/api/auth/register",
        json={
            "name": "Long Password User",
            "email": "longpass@example.com",
            "password": "a" * 80,
        },
    )
    assert response.status_code == 422


def test_hash_password_rejects_over_72_bytes():
    with pytest.raises(ValueError, match="72-byte"):
        hash_password("b" * 73)


def test_keywords_endpoint_returns_404_for_missing_destination(client):
    response = client.get("/api/destinations/999999/keywords")
    assert response.status_code == 404


def test_feedback_rejects_invalid_issue_type(client, db_session):
    from app.db.models import Destination

    dest = db_session.query(Destination).first()
    if not dest:
        dest = Destination(name="Test City", country="India", category="Heritage", description="Historic city")
        db_session.add(dest)
        db_session.commit()
        db_session.refresh(dest)

    response = client.post(
        "/api/feedback/report",
        json={
            "destination_id": dest.id,
            "issue_type": "Arbitrary Unlisted Type",
            "comment": "Checking server-side allowlist enforcement.",
        },
    )
    assert response.status_code == 422
    assert "Invalid issue type" in response.json()["detail"]
