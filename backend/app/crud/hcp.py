from sqlalchemy.orm import Session

from app.models.hcp import HCP
from app.schemas.hcp import HCPCreate


def create_hcp(db: Session, hcp: HCPCreate):
    db_hcp = HCP(**hcp.model_dump())

    db.add(db_hcp)
    db.commit()
    db.refresh(db_hcp)

    return db_hcp


def get_hcps(db: Session):
    return db.query(HCP).all()


def get_hcp(db: Session, hcp_id: int):
    return db.query(HCP).filter(HCP.id == hcp_id).first()


def delete_hcp(db: Session, hcp_id: int):
    hcp = db.query(HCP).filter(HCP.id == hcp_id).first()

    if hcp:
        db.delete(hcp)
        db.commit()

    return hcp

def update_hcp(db: Session, hcp_id: int, hcp_data: HCPCreate):

    hcp = db.query(HCP).filter(HCP.id == hcp_id).first()

    if not hcp:
        return None

    hcp.name = hcp_data.name
    hcp.email = hcp_data.email
    hcp.city = hcp_data.city
    hcp.specialty = hcp_data.specialty
    hcp.hospital = hcp_data.hospital

    db.commit()
    db.refresh(hcp)

    return hcp