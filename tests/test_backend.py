import pytest
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"

def test_get_regions():
    response = client.get("/api/regions")
    assert response.status_code == 200
    regions = response.json()
    assert len(regions) >= 5
    region_names = [r["name"] for r in regions]
    assert any("Western Ghats" in name for name in region_names)
    assert any("Sundarbans" in name for name in region_names)

def test_satellite_observations():
    response = client.get("/api/satellite/observations")
    assert response.status_code == 200
    observations = response.json()
    assert len(observations) >= 1
    assert "Sentinel-2" in observations[0]["satellite_name"]
    assert "B08" in observations[0]["bands_available"]

def test_dashboard_metrics():
    response = client.get("/api/analytics/dashboard")
    assert response.status_code == 200
    metrics = response.json()
    assert metrics["total_monitored_area_ha"] > 0
    assert metrics["estimated_forest_coverage_pct"] > 50.0
    assert len(metrics["regional_summary"]) >= 4

def test_alerts_endpoint():
    response = client.get("/api/alerts")
    assert response.status_code == 200
    alerts = response.json()
    assert len(alerts) >= 1
    first_alert = alerts[0]
    assert "ALT-" in first_alert["alert_code"]
    assert first_alert["confidence"] > 0.70

def test_model_status():
    response = client.get("/api/model/status")
    assert response.status_code == 200
    status = response.json()
    assert status["model_name"] == "ForestUNet"
    assert status["in_channels"] == 4
    assert status["native_resolution"] == "10m"

def test_reports_list():
    response = client.get("/api/reports")
    assert response.status_code == 200
    reports = response.json()
    assert len(reports) >= 1
    assert "REP-" in reports[0]["report_code"]

def test_api_segmentation():
    payload = {
        "observation_id": "obs-wg-2026-11-20",
        "model_version": "unet-s2-v2.4",
        "confidence_threshold": 0.60
    }
    response = client.post("/api/analysis/segment", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "forest_coverage_pct" in data
    assert data["forest_coverage_pct"] > 0.0
    assert data["forest_area_ha"] > 0.0

def test_api_change_detection():
    payload = {
        "region_id": "western-ghats",
        "baseline_obs_id": "obs-wg-2025-11-15",
        "target_obs_id": "obs-wg-2026-11-20",
        "min_area_ha": 0.1,
        "confidence_threshold": 0.75
    }
    response = client.post("/api/analysis/change-detection", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "potential_loss_ha" in data
    assert data["potential_loss_ha"] > 0.0
    assert "geojson_data" in data
    assert data["geojson_data"]["type"] == "FeatureCollection"
