from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from backend.database.database import get_db
from backend.models.models import Region
from backend.schemas.schemas import RegionResponse

router = APIRouter(prefix="/regions", tags=["Regions"])

@router.get("", response_model=List[RegionResponse])
def get_all_regions(db: Session = Depends(get_db)):
    regions = db.query(Region).all()
    return regions

@router.get("/{region_id}", response_model=RegionResponse)
def get_region(region_id: str, db: Session = Depends(get_db)):
    region = db.query(Region).filter(Region.id == region_id).first()
    if not region:
        raise HTTPException(status_code=404, detail="Region not found")
    return region
