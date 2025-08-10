# backend/main.py
from fastapi import Depends, FastAPI, HTTPException, Response
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
import google.generativeai as genai
from pydantic import BaseModel

from . import crud, models, schemas
from .database import SessionLocal, engine

load_dotenv()

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

origins = ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/events/", response_model=schemas.QmsEvent)
def create_event(event: schemas.QmsEventCreate, db: Session = Depends(get_db)):
    return crud.create_qms_event(db=db, event=event)

@app.get("/events/", response_model=List[schemas.QmsEvent])
def read_events(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    events = crud.get_events(db, skip=skip, limit=limit)
    return events

class AiQueryRequest(BaseModel):
    query: str

@app.post("/ai/ask")
def ask_ai_assistant(request: AiQueryRequest, db: Session = Depends(get_db)):
    try:
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in .env file")
        genai.configure(api_key=api_key)
        # --- THIS LINE IS THE FIX ---
        model = genai.GenerativeModel('gemini-1.5-flash')
        # -------------------------
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI configuration error: {e}")

    events = crud.get_events(db=db, limit=100)
    
    events_data = [
        {
            "event_id": event.event_id, "title": event.title,
            "description": event.description, "event_type": event.event_type.value,
            "status": event.status.value, "severity": event.severity.value,
            "initiator": event.initiator, "department": event.department,
            "created_at": event.created_at.isoformat()
        } for event in events
    ]

    prompt = f"""
    You are an expert QMS assistant for a life sciences company. 
    Analyze the following list of QMS events, which are provided in JSON format.
    Based ONLY on this data, answer the user's query. Be concise and professional. Do not answer questions that are not related to the provided QMS data.

    Event Data:
    {events_data}

    User's Query: "{request.query}"
    """

    try:
        response = model.generate_content(prompt)
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error communicating with AI: {str(e)}")