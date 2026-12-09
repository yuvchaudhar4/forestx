from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Any, Dict
from datetime import datetime

class RegionBase(BaseModel):
    id: str
    name: str
    country: str = "India"
    center_lat: float
    center_lng: float
    coordinates_display: Optional[str] = None
    total_area_ha: float = 0.0
    forest_coverage_pct: float = 0.0
    description: Optional[str] = None
    risk_level: str = "Moderate"
    bounds_geojson: Optional[Dict[str, Any]] = None

class RegionResponse(RegionBase):
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

class SatelliteSearchRequest(BaseModel):
    region_id: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    max_cloud_coverage: Optional[float] = 15.0

class SatelliteObservationResponse(BaseModel):
    id: str
    region_id: str
    satellite_name: str
    acquisition_date: str
    cloud_coverage: float
    tile_id: str
    processing_level: str
    resolution_m: int
    bands_available: List[str]
    status: str
    model_config = ConfigDict(from_attributes=True)

class SegmentationRequest(BaseModel):
    observation_id: str
    model_version: Optional[str] = "unet-s2-v2.4"
    confidence_threshold: Optional[float] = 0.65

class SegmentationResponse(BaseModel):
    id: Optional[str] = None
    observation_id: str
    forest_coverage_pct: float
    forest_area_ha: float
    non_forest_area_ha: float
    model_confidence: float
    iou_score: float
    inference_time_ms: int = 380
    bands_used: List[str] = ["B02", "B03", "B04", "B08"]
    observation_date: str
    mask_path: Optional[str] = None

class ChangeDetectionRequest(BaseModel):
    region_id: str
    baseline_obs_id: str
    target_obs_id: str
    min_area_ha: Optional[float] = 0.5
    confidence_threshold: Optional[float] = 0.80

class ChangeDetectionResponse(BaseModel):
    id: Optional[str] = None
    region_id: str
    baseline_date: str
    target_date: str
    potential_loss_ha: float
    potential_loss_km2: float
    clusters_detected: int
    avg_confidence: float
    seasonal_phenology_rejection_pct: float = 14.2
    cloud_masked_pct: float = 0.0
    status: str
    geojson_data: Optional[Dict[str, Any]] = None

class AlertResponse(BaseModel):
    id: str
    alert_code: str
    location_name: str
    coordinates_display: str
    centroid_lat: float
    centroid_lng: float
    area_ha: float
    confidence: float
    status: str
    previous_obs_date: Optional[str] = None
    current_obs_date: Optional[str] = None
    disturbance_type: str
    notes: Optional[str] = None
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

class AlertUpdate(BaseModel):
    status: str
    notes: Optional[str] = None

class ReportGenerateRequest(BaseModel):
    region_id: str
    title: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    model_version: Optional[str] = "unet-s2-v2.4"

class ReportResponse(BaseModel):
    id: str
    report_code: str
    region_id: str
    title: str
    period_description: str
    total_loss_ha: float
    confidence: float
    download_url: str
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

class DashboardMetricsResponse(BaseModel):
    is_demo: bool = False
    total_monitored_area_ha: float
    estimated_forest_coverage_pct: float
    potential_forest_loss_ha: float
    detection_events_count: int
    regions_requiring_investigation: int
    historical_coverage_trend: List[Dict[str, Any]]
    recent_detection_events: List[Dict[str, Any]]
    regional_summary: List[Dict[str, Any]]
