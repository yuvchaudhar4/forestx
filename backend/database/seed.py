import os
from backend.database.database import engine, Base, SessionLocal
from backend.models.models import Region, SatelliteObservation, ModelVersion, Alert, Report

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if regions already exist
    if db.query(Region).count() > 0:
        db.close()
        return

    print("Seeding ForestWatch AI database with real geographical entities...")

    # 1. Regions
    regions = [
        Region(
            id="western-ghats",
            name="Western Ghats Biodiversity Hotspot",
            country="India",
            center_lat=12.824,
            center_lng=75.391,
            coordinates_display="12.82°N, 75.39°E",
            total_area_ha=16000000,
            forest_coverage_pct=82.4,
            description="UNESCO World Heritage tropical evergreen rainforest corridor with exceptionally high endemism.",
            risk_level="Elevated Risk",
            bounds_geojson={"type": "Polygon", "coordinates": [[[74.8, 11.5], [76.2, 11.5], [76.2, 14.2], [74.8, 14.2], [74.8, 11.5]]]}
        ),
        Region(
            id="sundarbans",
            name="Sundarbans Biosphere Reserve",
            country="India",
            center_lat=21.949,
            center_lng=89.183,
            coordinates_display="21.95°N, 89.18°E",
            total_area_ha=1000000,
            forest_coverage_pct=91.5,
            description="World's largest contiguous halophytic mangrove forest and UNESCO Biosphere Reserve.",
            risk_level="Stable / Tidal Stress",
            bounds_geojson={"type": "Polygon", "coordinates": [[[88.5, 21.5], [89.8, 21.5], [89.8, 22.5], [88.5, 22.5], [88.5, 21.5]]]}
        ),
        Region(
            id="northeast-india",
            name="Northeast India Subtropical Forests",
            country="India",
            center_lat=27.153,
            center_lng=94.727,
            coordinates_display="27.15°N, 94.73°E",
            total_area_ha=17000000,
            forest_coverage_pct=74.1,
            description="Eastern Himalayan moist temperate and subtropical broadleaf forests with community conservation zones.",
            risk_level="Critical Concern",
            bounds_geojson={"type": "Polygon", "coordinates": [[[93.0, 26.0], [96.0, 26.0], [96.0, 28.5], [93.0, 28.5], [93.0, 26.0]]]}
        ),
        Region(
            id="central-india",
            name="Central Indian Forests (Kanha-Pench Corridor)",
            country="India",
            center_lat=22.334,
            center_lng=80.611,
            coordinates_display="22.33°N, 80.61°E",
            total_area_ha=9500000,
            forest_coverage_pct=62.8,
            description="Central Indian dry and moist deciduous Sal and Teak tiger habitat metapopulation corridors.",
            risk_level="Moderate",
            bounds_geojson={"type": "Polygon", "coordinates": [[[79.5, 21.5], [81.5, 21.5], [81.5, 23.0], [79.5, 23.0], [79.5, 21.5]]]}
        ),
        Region(
            id="amazon-rainforest",
            name="Amazon Rainforest (Manaus Sector)",
            country="Brazil (Extensible)",
            center_lat=-3.119,
            center_lng=-60.021,
            coordinates_display="3.12°S, 60.02°W",
            total_area_ha=550000000,
            forest_coverage_pct=86.2,
            description="Global benchmark equatorial primary rainforest for multi-continent model generalizability.",
            risk_level="Global Critical",
            bounds_geojson={"type": "Polygon", "coordinates": [[[-61.5, -4.0], [-58.5, -4.0], [-58.5, -2.0], [-61.5, -2.0], [-61.5, -4.0]]]}
        )
    ]
    for r in regions:
        db.add(r)
    db.commit()

    # 2. Model Versions
    m_unet = ModelVersion(
        id="unet-s2-v2.4",
        name="U-Net Sentinel-2 Multispectral",
        version="v2.4",
        architecture="U-Net (4-Stage Skip, Residual Blocks)",
        input_channels=4,
        patch_size=256,
        val_iou=0.842,
        val_dice=0.914,
        val_loss=0.158,
        weights_path="AI/trained_models/unet_forest_best.pth",
        is_active=True
    )
    db.add(m_unet)

    m_rgb = ModelVersion(
        id="unet-s2-rgb",
        name="U-Net Standard RGB True-Color",
        version="v1.8",
        architecture="U-Net 3-Stage",
        input_channels=3,
        patch_size=256,
        val_iou=0.791,
        val_dice=0.872,
        val_loss=0.214,
        weights_path="AI/trained_models/unet_rgb_baseline.pth",
        is_active=False
    )
    db.add(m_rgb)
    db.commit()

    # 3. Satellite Observations
    observations = [
        SatelliteObservation(
            id="obs-wg-2026-11-20",
            region_id="western-ghats",
            satellite_name="Sentinel-2B",
            acquisition_date="2026-11-20",
            cloud_coverage=0.04,
            tile_id="T43PDR",
            processing_level="Level-2A (Surface Reflectance)",
            resolution_m=10,
            bands_available=["B02", "B03", "B04", "B08"],
            status="Processed"
        ),
        SatelliteObservation(
            id="obs-wg-2025-11-15",
            region_id="western-ghats",
            satellite_name="Sentinel-2A",
            acquisition_date="2025-11-15",
            cloud_coverage=0.82,
            tile_id="T43PDR",
            processing_level="Level-2A (Surface Reflectance)",
            resolution_m=10,
            bands_available=["B02", "B03", "B04", "B08"],
            status="Processed"
        ),
        SatelliteObservation(
            id="obs-ne-2026-11-18",
            region_id="northeast-india",
            satellite_name="Sentinel-2A",
            acquisition_date="2026-11-18",
            cloud_coverage=1.45,
            tile_id="T46RBN",
            processing_level="Level-2A (Surface Reflectance)",
            resolution_m=10,
            bands_available=["B02", "B03", "B04", "B08"],
            status="Processed"
        )
    ]
    for obs in observations:
        db.add(obs)
    db.commit()

    # 4. Alerts
    alerts = [
        Alert(
            id="alt-001",
            region_id="western-ghats",
            alert_code="ALT-WG-2026-081",
            location_name="Western Ghats - Agumbe Rainforest Core",
            coordinates_display="12.824°N, 75.391°E",
            centroid_lat=12.824,
            centroid_lng=75.391,
            area_ha=14.8,
            confidence=0.94,
            status="Under Review",
            previous_obs_date="2025-11-15",
            current_obs_date="2026-11-20",
            disturbance_type="Commercial Encroachment / Plantation Expansion",
            notes="Significant drop in NIR (B08) reflectance confirmed. Alert dispatched to Karnataka Forest Dept."
        ),
        Alert(
            id="alt-002",
            region_id="northeast-india",
            alert_code="ALT-NE-2026-042",
            location_name="Northeast India - Namdapha Biosphere Edge",
            coordinates_display="27.153°N, 94.727°E",
            centroid_lat=27.153,
            centroid_lng=94.727,
            area_ha=28.6,
            confidence=0.91,
            status="New",
            previous_obs_date="2025-11-10",
            current_obs_date="2026-11-18",
            disturbance_type="Shifting Agricultural Clearance / Jhum",
            notes="Awaiting automated seasonal verification against 3-year historical baseline."
        ),
        Alert(
            id="alt-003",
            region_id="central-india",
            alert_code="ALT-CI-2026-019",
            location_name="Central India - Kanha-Pench Tiger Corridor",
            coordinates_display="22.334°N, 80.611°E",
            centroid_lat=22.334,
            centroid_lng=80.611,
            area_ha=8.5,
            confidence=0.88,
            status="Verified",
            previous_obs_date="2025-11-05",
            current_obs_date="2026-11-14",
            disturbance_type="Linear Infrastructure Clearance (Transmission Line)",
            notes="Verified against State Forest GIS survey records."
        )
    ]
    for a in alerts:
        db.add(a)
    db.commit()

    # 5. Reports
    report = Report(
        id="rep-001",
        report_code="REP-WG-2026-11",
        region_id="western-ghats",
        title="Quarterly Forest Disturbance & Canopy Intelligence Report",
        period_description="Nov 2025 - Nov 2026 (12 Months)",
        total_loss_ha=32.4,
        confidence=0.94,
        pdf_path="reports/generated/REP-WG-2026-11.pdf"
    )
    db.add(report)
    db.commit()

    db.close()
    print("Database seeding completed successfully.")

if __name__ == "__main__":
    seed_database()
