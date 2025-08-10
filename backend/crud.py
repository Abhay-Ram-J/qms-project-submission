# backend/crud.py
from sqlalchemy.orm import Session
from . import models, schemas
from datetime import date, timedelta

def get_events(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.QmsEvent).offset(skip).limit(limit).all()

def create_qms_event(db: Session, event: schemas.QmsEventCreate):
    # Generate a unique event_id
    last_event_id = db.query(models.QmsEvent).count()
    new_id_num = last_event_id + 1
    event_prefix = event.event_type.name[:3] # DEV, CAP, etc.
    event_id = f"{event_prefix}-{date.today().year}-{new_id_num:03d}"

    # Calculate due date (e.g., 30 days from creation)
    due_date = date.today() + timedelta(days=30)

    db_event = models.QmsEvent(
        **event.model_dump(),
        event_id=event_id,
        due_date=due_date,
        status=schemas.EventStatus.OPEN
    )
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event