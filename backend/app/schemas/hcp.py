from pydantic import BaseModel


class HCPBase(BaseModel):
    name: str
    specialty: str
    hospital: str
    city: str
    email: str


class HCPCreate(HCPBase):
    pass


class HCPResponse(HCPBase):
    id: int

    class Config:
        from_attributes = True