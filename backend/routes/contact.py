from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Contact
from schema import ContactSchema

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/contact")
def create_contact(data: ContactSchema, db: Session = Depends(get_db)):
    new_contact = Contact(
        name=data.name,
        email=data.email,
        message=data.message
    )
    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)

    return {"message": "Saved in MySQL"}