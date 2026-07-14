from sqlalchemy import Column, Integer, String
from app.database.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    doctor_name = Column(String)

    product_name = Column(String)

    interaction_type = Column(String)

    summary = Column(String)

    sentiment = Column(String)

    follow_up = Column(String)