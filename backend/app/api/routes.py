from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.groq_service import generate_hcp_summary

from app.database.database import get_db
from app.schemas.hcp import HCPCreate
from app.crud.hcp import (
    create_hcp,
    get_hcps,
    get_hcp,
    delete_hcp,
    update_hcp,
)

router = APIRouter()


@router.post("/hcp")
def create(hcp: HCPCreate, db: Session = Depends(get_db)):
    return create_hcp(db, hcp)


@router.get("/hcp")
def all_hcps(db: Session = Depends(get_db)):
    return get_hcps(db)



@router.get("/hcp/{hcp_id}")
def single(hcp_id: int, db: Session = Depends(get_db)):
    hcp = get_hcp(db, hcp_id)

    if not hcp:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return hcp

@router.put("/hcp/{hcp_id}")
def update(
    hcp_id: int,
    hcp: HCPCreate,
    db: Session = Depends(get_db)
):

    updated = update_hcp(db, hcp_id, hcp)

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return updated


@router.delete("/hcp/{hcp_id}")
def delete(hcp_id: int, db: Session = Depends(get_db)):
    hcp = delete_hcp(db, hcp_id)

    if not hcp:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return {
        "message": "HCP deleted successfully"
    }

from fastapi import HTTPException

@router.get("/hcp/{hcp_id}/summary")
def hcp_summary(hcp_id: int, db: Session = Depends(get_db)):
    hcp = get_hcp(db, hcp_id)

    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")

    summary = generate_hcp_summary(
        {
            "name": hcp.name,
            "specialty": hcp.specialty,
            "hospital": hcp.hospital,
            "city": hcp.city,
            "email": hcp.email,
        }
    )

    return {
        "hcp_id": hcp.id,
        "summary": summary
    }

@router.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "AI CRM Backend"
    }

from app.utils.logger import logger
logger.info("Creating new HCP")