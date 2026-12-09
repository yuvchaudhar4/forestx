import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from backend.database.database import Base

class Region(Base):
    __tablename__ = "regions"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(128), nullable=False)
    country = Column(String(64), default="India")
    center_lat = Column(Float, nullable=False)
    center_lng = Column(Float, nullable=False)
    coordinates_display = Column(String(64))
    total_area_ha = Column(Float, default=0.0)
    forest_coverage_pct = Column(Float, default=0.0)
    description = Column(Text)
    risk_level = Column(String(32), default="Moderate")
    bounds_geojson = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    observations = relationship("SatelliteObservation", back_populates="region")
    alerts = relationship("Alert", back_populates="region")


class SatelliteObservation(Base):
    __tablename__ = "satellite_observations"

    id = Column(String(128), primary_key=True, index=True)
    region_id = Column(String(64), ForeignKey("regions.id"), nullable=False)
    satellite_name = Column(String(64), default="Sentinel-2B")
    acquisition_date = Column(String(32), nullable=False)
    cloud_coverage = Column(Float, default=0.0)
    tile_id = Column(String(32), default="T43PDR")
    processing_level = Column(String(64), default="Level-2A (BOA Reflectance)")
    resolution_m = Column(Integer, default=10)
    bands_available = Column(JSON, default=lambda: ["B02", "B03", "B04", "B08"])
    file_path = Column(String(256), nullable=True)
    status = Column(String(64), default="Ready")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    region = relationship("Region", back_populates="observations")
    segmentations = relationship("SegmentationResult", back_populates="observation")


class ModelVersion(Base):
    __tablename__ = "model_versions"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(128), nullable=False)
    version = Column(String(32), default="v2.4")
    architecture = Column(String(64), default="U-Net (4-Stage Skip)")
    input_channels = Column(Integer, default=4)
    patch_size = Column(Integer, default=256)
    val_iou = Column(Float, default=0.842)
    val_dice = Column(Float, default=0.914)
    val_loss = Column(Float, default=0.158)
    weights_path = Column(String(256), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class SegmentationResult(Base):
    __tablename__ = "segmentation_results"

    id = Column(String(64), primary_key=True, index=True)
    observation_id = Column(String(128), ForeignKey("satellite_observations.id"), nullable=False)
    model_version_id = Column(String(64), ForeignKey("model_versions.id"), nullable=True)
    forest_coverage_pct = Column(Float, nullable=False)
    forest_area_ha = Column(Float, nullable=False)
    non_forest_area_ha = Column(Float, nullable=False)
    confidence_score = Column(Float, default=0.92)
    iou_score = Column(Float, default=0.84)
    mask_path = Column(String(256), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    observation = relationship("SatelliteObservation", back_populates="segmentations")


class ChangeDetectionResult(Base):
    __tablename__ = "change_detection_results"

    id = Column(String(64), primary_key=True, index=True)
    region_id = Column(String(64), ForeignKey("regions.id"), nullable=False)
    baseline_obs_id = Column(String(128), nullable=False)
    target_obs_id = Column(String(128), nullable=False)
    potential_loss_ha = Column(Float, nullable=False)
    potential_loss_km2 = Column(Float, nullable=False)
    clusters_count = Column(Integer, default=1)
    confidence_score = Column(Float, default=0.90)
    geojson_data = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    alerts = relationship("Alert", back_populates="change_detection")


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(String(64), primary_key=True, index=True)
    change_detection_id = Column(String(64), ForeignKey("change_detection_results.id"), nullable=True)
    region_id = Column(String(64), ForeignKey("regions.id"), nullable=False)
    alert_code = Column(String(64), unique=True, index=True)
    location_name = Column(String(128), nullable=False)
    coordinates_display = Column(String(64), nullable=False)
    centroid_lat = Column(Float, nullable=False)
    centroid_lng = Column(Float, nullable=False)
    area_ha = Column(Float, nullable=False)
    confidence = Column(Float, default=0.90)
    status = Column(String(32), default="New") # New, Under Review, Verified, Dismissed
    previous_obs_date = Column(String(32))
    current_obs_date = Column(String(32))
    disturbance_type = Column(String(128), default="Potential Forest Loss")
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    region = relationship("Region", back_populates="alerts")
    change_detection = relationship("ChangeDetectionResult", back_populates="alerts")


class Report(Base):
    __tablename__ = "reports"

    id = Column(String(64), primary_key=True, index=True)
    report_code = Column(String(64), unique=True, index=True)
    region_id = Column(String(64), ForeignKey("regions.id"), nullable=False)
    title = Column(String(256), nullable=False)
    period_description = Column(String(128))
    total_loss_ha = Column(Float, default=0.0)
    confidence = Column(Float, default=0.90)
    pdf_path = Column(String(256), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
