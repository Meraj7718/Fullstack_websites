from pydantic import BaseModel, Field
from datetime import date
from typing import Optional


class ServiceBase(BaseModel):
    name: str = Field(..., min_length=3, max_length=50)
    description: Optional[str]


class ServiceCreate(ServiceBase):
    pass


class ServiceResponse(ServiceBase):
    id: int

    class Config:
        orm_mode = True


class BookingCreate(BaseModel):
    name: str = Field(..., min_length=3)
    phone: str = Field(..., min_length=10, max_length=15)
    address: str
    service_id: int
    problem: str
    date: date


class BookingResponse(BookingCreate):
    id: int
    status: str

    class Config:
        orm_mode = True