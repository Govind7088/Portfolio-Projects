from pydantic import BaseModel

class ContactSchema(BaseModel):
    name: str
    email: str
    message: str

class AdminLogin(BaseModel):
    username: str
    password: str