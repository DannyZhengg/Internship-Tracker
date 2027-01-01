from sqlalchemy import String, Text, Date, ForeignKey, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column
from datetime import date, datetime
from uuid import uuid4
from database import Base


class RecruitingCycle(Base):
    __tablename__ = "recruiting_cycles"

    id: Mapped[str] = mapped_column(
        String,
        primary_key=True,
        default=lambda: str(uuid4())
    )

    user_id: Mapped[str] = mapped_column(
        String,
        nullable=False,
        index=True
    )

    name: Mapped[str] = mapped_column(String)

    artwork_id: Mapped[str] = mapped_column(
        String,
        default="cliff-walk"
    )


class Application(Base):
    __tablename__ = "applications"

    id: Mapped[str] = mapped_column(
        String,
        primary_key=True,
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


class ApplicationStatusHistory(Base):
    __tablename__ = "application_status_history"

    id: Mapped[str] = mapped_column(
        String,
        primary_key=True,
        default=lambda: str(uuid4())
    )

    application_id: Mapped[str] = mapped_column(
        ForeignKey("applications.id", ondelete="CASCADE"),
        index=True
    )

    from_status: Mapped[str | None] = mapped_column(String)

    to_status: Mapped[str] = mapped_column(String)

    changed_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )