from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from database import engine, SessionLocal
from models import Base, Contact
from sqlalchemy.orm import Session
from schema import ContactSchema, AdminLogin
from fastapi import HTTPException


app = FastAPI()

Base.metadata.create_all(bind=engine)

# DB Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Allow React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React Vite default
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Test API
@app.get("/")
def read_root():
    return {"message": "Backend is connected!"}

@app.get("/contacts")
def get_contacts():
    return {"message": "Use POST to send data"}


# POST API (Save Data)
@app.post("/contacts")
def create_contact(data: ContactSchema, db: Session = Depends(get_db)):
    new_contact = Contact(
        name=data.name,
        email=data.email,
        message=data.message
    )
    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)

    return {"message": "Form submitted successfully"}

@app.get("/admin/contacts")
def get_all_contacts(username: str, password: str, db: Session = Depends(get_db)):
    if username != ADMIN_USERNAME or password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")

    contacts = db.query(Contact).all()
    return contacts

ADMIN_USERNAME = "Govind"
ADMIN_PASSWORD = "4321"

@app.post("/admin/login")
def admin_login(data: AdminLogin):
    if data.username == ADMIN_USERNAME and data.password == ADMIN_PASSWORD:
        return {"message": "Login successful"}
    else:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    
@app.delete("/admin/contacts/{id}")
def delete_contact(id: int, db: Session = Depends(get_db)):
    contact = db.query(Contact).filter(Contact.id == id).first()
    
    if not contact:
        raise HTTPException(status_code=404, detail="Not found")

    db.delete(contact)
    db.commit()

    return {"message": "Deleted successfully"}