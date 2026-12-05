"""Processes refuse to start on a role that skips row-level security (cross-project leak)."""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import Engine

from apps.api import main
from apps.api.db.session import RlsBypassError, assert_rls_enforced
from apps.api.settings import Settings

pytestmark = pytest.mark.integration


def test_runtime_role_passes_and_owner_role_is_refused(
    app_engine: Engine, owner_engine: Engine
) -> None:
    assert_rls_enforced(app_engine)  # saq_app: no superuser, no BYPASSRLS
    with pytest.raises(RlsBypassError, match="row-level security is off"):
        assert_rls_enforced(owner_engine)  # the owner/migrator role is a superuser


def test_api_does_not_start_on_a_bypassing_role(
    monkeypatch: pytest.MonkeyPatch, app_engine: Engine, owner_engine: Engine
) -> None:
    monkeypatch.setattr(
        main, "get_settings", lambda: Settings(database_url="postgresql+psycopg://x@h/db")
    )
    monkeypatch.setattr(main, "make_engine", lambda _url: owner_engine)
    with pytest.raises(RlsBypassError), TestClient(main.create_app()):
        pass
    monkeypatch.setattr(main, "make_engine", lambda _url: app_engine)
    with TestClient(main.create_app()) as client:  # a proper runtime role starts normally
        assert client.get("/api/v1/healthz").status_code == 200
