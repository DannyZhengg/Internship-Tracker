from pydantic import BaseModel, ConfigDict, Field
from datetime import date
from typing import Literal

class CycleCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)


class CycleResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    artwork_id: str

ApplicationStatus = Literal[
    "Saved", "Applied", "OA",
    "Interviewing", "Offer", "Rejected"
]

class ApplicationCreate(BaseModel):
    cycle_id: str
    company: str = Field(min_length=1)
    role: str = Field(min_length=1)
    location: str = ""
    link: str = ""
    date_applied: date | None = None
    notes: str = ""


class ApplicationResponse(ApplicationCreate):
    model_config = ConfigDict(from_attributes=True)

    id: str
    status: ApplicationStatus

class ApplicationUpdate(BaseModel):
    company: str | None = Field(default=None, min_length=1)
    role: str | None = Field(default=None, min_length=1)
    location: str | None = None
    link: str | None = None
    date_applied: date | None = None
    notes: str | None = None
    status: ApplicationStatus | None = None

class StatusTransition(BaseModel):
    source: ApplicationStatus
    target: ApplicationStatus
    value: int


class AnalyticsResponse(BaseModel):
    total_applications: int
    total_oa: int
    total_interviews: int
    total_offers: int
    transitions: list[StatusTransition]
    journeys: list[ApplicationJourney]

class ApplicationJourney(BaseModel):
    statuses: list[ApplicationStatus]

class CycleSummary(BaseModel):
    id: str
    name: str
    total_applications: int
    total_interviews: int
    total_offers: int
    status_counts: dict[str, int]
    artwork_id: str

class CycleArtworkUpdate(BaseModel):
    artwork_id: Literal[
        "springtime",
        "cliff-walk",
        "haystacks",
        "winter-road"
    ]

class CycleUpdate(BaseModel):
    name: str = Field(min_length=1, max_length=100)