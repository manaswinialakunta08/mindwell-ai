import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from main import app


@pytest.fixture()
def client():
    with TestClient(app) as test_client:
        yield test_client


VALID_SAMPLE_ROW_1 = {
    "Age": 21,
    "Gender": "Male",
    "Country": "Other",
    "Academic_Level": "Undergraduate",
    "Most_Used_Platform": "Facebook",
    "Purpose_Of_Use": "Networking",
    "Avg_Daily_Usage_Hours": 4.0,
    "Daily_Unlocks": 134,
    "Study_Hours": 4.5,
    "Physical_Activity_Hours": 2.2,
    "Sleep_Hours_Per_Night": 6.7,
    "Stress_Level": "Medium",
}


def test_health_and_swagger_docs(client: TestClient):
    health = client.get("/api/health")
    assert health.status_code == 200
    body = health.json()
    assert body["status"] == "ok"
    assert body["model_loaded"] is True
    assert body["dataset_loaded"] is True

    docs = client.get("/docs")
    assert docs.status_code == 200

    openapi = client.get("/openapi.json")
    assert openapi.status_code == 200
    paths = openapi.json()["paths"]
    assert "/api/health" in paths
    assert "/api/model-info" in paths
    assert "/api/predict" in paths


def test_model_info_endpoint(client: TestClient):
    resp = client.get("/api/model-info")
    assert resp.status_code == 200
    data = resp.json()
    assert data["target_name"] == "Mental_Health_Score"
    assert len(data["input_features"]) == 12
    assert len(data["pipeline_features"]) == 12
    assert len(data["countries"]) == 111
    assert data["dataset_summary"]["unique_records"] == 4998
    assert data["dataset_summary"]["target_stats"]["min"] == 3.6
    assert data["dataset_summary"]["target_stats"]["max"] == 9.4


def test_predict_real_model_and_country_grouping(client: TestClient):
    resp = client.post("/api/predict", json=VALID_SAMPLE_ROW_1)
    assert resp.status_code == 200
    data = resp.json()
    assert data["grouped_country"] == "Other"
    assert 6.0 <= data["predicted_score"] <= 7.5
    assert 0.0 <= data["dataset_percentile"] <= 100.0
    assert len(data["insights"]) == 4

    # Ungrouped country (Japan) maps to Other; grouped country (India) stays India
    resp_japan = client.post(
        "/api/predict",
        json={**VALID_SAMPLE_ROW_1, "Country": "Japan"},
    )
    assert resp_japan.status_code == 200
    assert resp_japan.json()["grouped_country"] == "Other"

    resp_india = client.post(
        "/api/predict",
        json={**VALID_SAMPLE_ROW_1, "Country": "India"},
    )
    assert resp_india.status_code == 200
    assert resp_india.json()["grouped_country"] == "India"


def test_predict_rejects_invalid_inputs(client: TestClient):
    # Invalid categorical Stress_Level
    bad_stress = client.post(
        "/api/predict",
        json={**VALID_SAMPLE_ROW_1, "Stress_Level": "Extreme"},
    )
    assert bad_stress.status_code == 422

    # Invalid platform
    bad_platform = client.post(
        "/api/predict",
        json={**VALID_SAMPLE_ROW_1, "Most_Used_Platform": "Reddit"},
    )
    assert bad_platform.status_code == 422

    # Negative hours
    bad_hours = client.post(
        "/api/predict",
        json={**VALID_SAMPLE_ROW_1, "Sleep_Hours_Per_Night": -2.0},
    )
    assert bad_hours.status_code == 422

    # Out of range Age
    bad_age = client.post(
        "/api/predict",
        json={**VALID_SAMPLE_ROW_1, "Age": 8},
    )
    assert bad_age.status_code == 422

    # Missing required field
    incomplete = dict(VALID_SAMPLE_ROW_1)
    incomplete.pop("Study_Hours")
    missing_field = client.post("/api/predict", json=incomplete)
    assert missing_field.status_code == 422
