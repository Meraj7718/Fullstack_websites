# from fastapi import APIRouter, Depends, HTTPException
# from sqlalchemy.orm import Session
# from app.database import SessionLocal
# from app import models, schemas
# from app.auth import get_current_user

# router = APIRouter(prefix="/bookings", tags=["Bookings"])


# def get_db():
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()


# @router.post("/", response_model=schemas.BookingResponse)
# def book_service(booking: schemas.BookingCreate, db: Session = Depends(get_db)):

#     service = db.query(models.Service).filter(models.Service.id == booking.service_id).first()
#     if not service:
#         raise HTTPException(status_code=404, detail="Service not found")

#     new_booking = models.Booking(**booking.dict())
#     db.add(new_booking)
#     db.commit()
#     db.refresh(new_booking)

#     return new_booking

# @router.get("/", response_model=list[schemas.BookingResponse], )
# def get_bookings(db: Session = Depends(get_db)):
#     return db.query(models.Booking).all()



from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app import models, schemas
from app.auth import get_current_user

router = APIRouter(prefix="/bookings", tags=["Bookings"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=schemas.BookingResponse)
def book_service(
    booking: schemas.BookingCreate,
    db: Session = Depends(get_db)
):
    service = db.query(models.Service).filter(
        models.Service.id == booking.service_id
    ).first()

    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    new_booking = models.Booking(**booking.dict())
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    return new_booking


@router.get("/", response_model=list[schemas.BookingResponse])
def get_bookings(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)   # 🔒 PROTECTED
):
    return db.query(models.Booking).all()

@router.put("/{booking_id}/status")
def update_booking_status(
    booking_id: int,
    status: str,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    booking = db.query(models.Booking).filter(models.Booking.id == booking_id).first()

    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    booking.status = status
    db.commit()
    db.refresh(booking)

    return {"message": "Status updated successfully"}