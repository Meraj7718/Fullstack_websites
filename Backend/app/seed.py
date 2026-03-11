from app.database import SessionLocal
from app import models

services_data = [
    {"name": "AC Repair", "description": "Air Conditioner Repair & Service"},
    {"name": "Fridge Repair", "description": "Refrigerator Repair & Gas Filling"},
    {"name": "Washing Machine Repair", "description": "All brands washing machine repair"},
    {"name": "Microwave Repair", "description": "Microwave and oven repair"},
]

db = SessionLocal()

for service in services_data:
    exists = db.query(models.Service).filter_by(name=service["name"]).first()
    if not exists:
        db.add(models.Service(**service))

db.commit()
db.close()

print("Default services added successfully.")