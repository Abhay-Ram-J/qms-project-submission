# backend/models.py
from sqlalchemy import Column, Integer, String, DateTime, Date, Enum
from .database import Base
from .schemas import EventType, EventStatus, SeverityLevel
import datetime

class QmsEvent(Base):
    __tablename__ = "qms_events"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(String, unique=True, index=True)
    title = Column(String, index=True)
    description = Column(String)
    department = Column(String)
    initiator = Column(String)
    event_type = Column(Enum(EventType))
    severity = Column(Enum(SeverityLevel))
    status = Column(Enum(EventStatus), default=EventStatus.OPEN)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    due_date = Column(Date)