from sqlalchemy import String, Text, Date, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from datetime import date
from uuid import uuid4
from database import Base


class RecruitingCycle(Base):
    __tablename__ = "recruiting_cycles"

    id: Mapped[str] = mapped_column(
        String, primary_key=True,
        default=lambda: str(uuid4())
    )
    name: Mapped[str] = mapped_column(String)


class Application(Base):
    __tablename__ = "applications"

    id: Mapped[str] = mapped_column(
        String, primary_key=True,
        default=lambda: str(uuid4())
    )
    cycle_id: Mapped[str] = mapped_column(
        ForeignKey("recruiting_cycles.id")
    )
    company: Mapped[str] = mapped_column(String)
    role: Mapped[str] = mapped_column(String)
    location: Mapped[str] = mapped_column(String, default="")
    link: Mapped[str] = mapped_column(Text, default="")
    date_applied: Mapped[date | None] = mapped_column(Date)
    notes: Mapped[str] = mapped_column(Text, default="")
    status: Mapped[str] = mapped_column(String, default="Applied")