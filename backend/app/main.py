from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.database.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI CRM HCP Assignment",
    version="1.0.0",
    description="AI-powered CRM for Healthcare Professionals"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://localhost:5174",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI CRM HCP API is running"}

app.include_router(router)