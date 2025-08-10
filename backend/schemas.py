# backend/schemas.py
from pydantic import BaseModel
from datetime import datetime, date
from enum import Enum

class EventType(str, Enum):
    DEVIATION = "Deviation"
    CAPA = "CAPA"
    CHANGE_CONTROL = "Change Control"
    AUDIT = "Audit"

class EventStatus(str, Enum):
    OPEN = "Open"
    IN_PROGRESS = "In Progress"
    PENDING_APPROVAL = "Pending Approval"
    CLOSED = "Closed"

class SeverityLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

# This is the schema for the data we expect when a user CREATES an event.
# It's used as the input for the API.
class QmsEventCreate(BaseModel):
    event_type: EventType
    title: str
    description: str
    department: str
    initiator: str
    severity: SeverityLevel

# This is the full schema for an event, including the fields our backend adds.
# It inherits from QmsEventCreate and adds the extra fields.
# This is the model that will be RETURNED by our API.
class QmsEvent(QmsEventCreate):
    id: int
    event_id: str
    created_at: datetime
    due_date: date
    status: EventStatus

    class Config:
        from_attributes = True # Pydantic v2 equivalent of orm_mode