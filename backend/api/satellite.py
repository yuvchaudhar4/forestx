from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from backend.database.database import get_db
from backend.models.models import SatelliteObservation
from backend.schemas.schemas import SatelliteObservationResponse, SatelliteSearchRequest

router = APIRouter(prefix="/satellite", tags=["Satellite"])

@router.get("/observations", response_model=List[SatelliteObservationResponse])
def get_observations(region_id: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(SatelliteObservation)
    if region_id:
        query = query.filter(SatelliteObservation.region_id == region_id)
    return query.all()

@router.post("/search", response_model=List[SatelliteObservationResponse])
def search_observations(payload: SatelliteSearchRequest, db: Session = Depends(get_db)):
    query = db.query(SatelliteObservation)
    if payload.region_id:
        query = query.filter(SatelliteObservation.region_id == payload.region_id)
    if payload.max_cloud_coverage is not None:
        query = query.filter(SatelliteObservation.cloud_coverage <= payload.max_cloud_coverage)
    return query.all()
