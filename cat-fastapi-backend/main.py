import enum
from datetime import date
from typing import Optional, List
from pydantic import BaseModel
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Date, Time, Enum, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session


# 1. KONFIGURASI DATABASE MYSQL

DATABASE_URL = "mysql+pymysql://root:@127.0.0.1:3306/cat_wellness"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# 2. STRUKTUR 3 TABEL RELASIONAL

class StatusEnum(str, enum.Enum):
    pending = "pending"
    confirmed = "confirmed"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    ownerName = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False, unique=True)

class Cat(Base):
    __tablename__ = "cats"
    id = Column(Integer, primary_key=True, index=True)
    catName = Column(String(100), nullable=False)
    breed = Column(String(100), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"))

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    cat_id = Column(Integer, ForeignKey("cats.id"))
    date = Column(Date, nullable=False)
    time = Column(Time, nullable=False)
    service = Column(String(100), nullable=False)
    status = Column(Enum(StatusEnum), default=StatusEnum.pending)

Base.metadata.create_all(bind=engine)


# 3. INISIALISASI FASTAPI & MIDDLEWARE CORS WIDE-OPEN

app = FastAPI(title="Cat Grooming System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Membuka akses untuk semua port localhost agar tidak terblokir
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BookingCreate(BaseModel):
    ownerName: str
    phone: str
    catName: str
    breed: Optional[str] = None
    date: date
    time: str 
    service: str


# 4. ENDPOINT API (FIXED LOGIC)


@app.get("/api/bookings")
def read_bookings(db: Session = Depends(get_db)):
    # Diambil langsung menggunakan class Booking tanpa imbuhan 'models.'
    results = db.query(Booking).order_by(Booking.id.desc()).all()
    
    output = []
    for b in results:
        user_data = db.query(User).filter(User.id == b.user_id).first()
        cat_data = db.query(Cat).filter(Cat.id == b.cat_id).first()
        
        output.append({
            "id": b.id,
            "ownerName": user_data.ownerName if user_data else "Unknown",
            "phone": user_data.phone if user_data else "",
            "catName": cat_data.catName if cat_data else "Unknown",
            "breed": cat_data.breed if cat_data else "",
            "date": str(b.date),
            "time": str(b.time),
            "service": b.service,
            "status": b.status
        })
    return output

@app.post("/api/bookings", status_code=status.HTTP_201_CREATED)
def create_booking(booking_data: BookingCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.phone == booking_data.phone).first()
    if not user:
        user = User(ownerName=booking_data.ownerName, phone=booking_data.phone)
        db.add(user)
        db.commit()
        db.refresh(user)

    cat = db.query(Cat).filter(Cat.catName == booking_data.catName, Cat.user_id == user.id).first()
    if not cat:
        cat = Cat(catName=booking_data.catName, breed=booking_data.breed, user_id=user.id)
        db.add(cat)
        db.commit()
        db.refresh(cat)

    db_booking = Booking(
        user_id=user.id,
        cat_id=cat.id,
        date=booking_data.date,
        time=booking_data.time,
        service=booking_data.service,
        status=StatusEnum.pending
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    
    return {
        "success": True,
        "newBooking": {
            "id": db_booking.id,
            "ownerName": user.ownerName,
            "phone": user.phone,
            "catName": cat.catName,
            "breed": cat.breed,
            "date": str(db_booking.date),
            "time": str(db_booking.time),
            "service": db_booking.service,
            "status": db_booking.status
        }
    }