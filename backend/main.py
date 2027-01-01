from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from schemas import CycleCreate, CycleResponse, ApplicationCreate, ApplicationResponse, ApplicationUpdate
from database import get_db
from models import RecruitingCycle, Application, ApplicationStatusHistory
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func
from schemas import AnalyticsResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Welcome to Pursuit API"}

@app.get("/cycles", response_model=list[CycleResponse])
def get_cycles(db: Session = Depends(get_db)):
    return db.scalars(select(RecruitingCycle)).all()

@app.post("/cycles", response_model=CycleResponse, status_code=201)
def create_cycle(
    data: CycleCreate,
    db: Session = Depends(get_db)
):
    cycle = RecruitingCycle(name =data.name)

    db.add(cycle)
    db.commit()
    db.refresh(cycle)

    return cycle

@app.post("/applications", response_model=ApplicationResponse, status_code=201)
def create_application(data: ApplicationCreate, db: Session = Depends(get_db)):
    cycle = db.get(RecruitingCycle, data.cycle_id)

    if cycle is None:
        raise HTTPException(status_code=404, detail="Recruiting cycle not found")

    application = Application(**data.model_dump())
    db.add(application)
    db.flush()

    history = ApplicationStatusHistory(
        application_id=application.id,
        from_status=None,
        to_status=application.status
    )

    db.add(history)
    db.commit()
    db.refresh(application)

    return application

@app.get("/applications", response_model=list[ApplicationResponse])
def get_applications(cycle_id: str, db: Session = Depends(get_db)
):
    statement = select(Application).where(
        Application.cycle_id == cycle_id
    )

    return db.scalars(statement).all()

@app.patch("/applications/{application_id}", response_model=ApplicationResponse)
def update_application(
    application_id: str,
    data: ApplicationUpdate,
    db: Session = Depends(get_db)
):
    application = db.get(Application, application_id)

    if application is None:
        raise HTTPException(status_code=404, detail="Application not found")

    old_status = application.status

    updates = data.model_dump(exclude_unset=True)

    for key, value in updates.items():
        if value is None and key != "date_applied":
            raise HTTPException(
                status_code=422,
                detail=f"{key} cannot be null"
            )

        setattr(application, key, value)

    if old_status != application.status:
        history = ApplicationStatusHistory(
            application_id=application.id,
            from_status=old_status,
            to_status=application.status
        )

        db.add(history)

    db.commit()
    db.refresh(application)

    return application

@app.delete("/applications/{application_id}", status_code=204)
def delete_application(application_id: str, db: Session = Depends(get_db)):
    application = db.get(Application, application_id)

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    db.delete(application)
    db.commit()

@app.get("/analytics", response_model=AnalyticsResponse)
def get_analytics(
    cycle_id: str,
    db: Session = Depends(get_db)
):
    applications = db.scalars(
        select(Application).where(
            Application.cycle_id == cycle_id
        )
    ).all()

    history = db.scalars(
        select(ApplicationStatusHistory)
        .join(Application)
        .where(Application.cycle_id == cycle_id)
        .order_by(ApplicationStatusHistory.changed_at)
    ).all()

    reached = {}

    for application in applications:
        reached[application.id] = {application.status}

    for record in history:
        reached[record.application_id].add(record.to_status)

        if record.from_status is not None:
            reached[record.application_id].add(record.from_status)

    statement = (
        select(
            ApplicationStatusHistory.from_status,
            ApplicationStatusHistory.to_status,
            func.count().label("value")
        )
        .join(Application)
        .where(
            Application.cycle_id == cycle_id,
            ApplicationStatusHistory.from_status.is_not(None)
        )
        .group_by(
            ApplicationStatusHistory.from_status,
            ApplicationStatusHistory.to_status
        )
    )

    rows = db.execute(statement).all()

    paths = {
        application.id: []
        for application in applications
    }

    for record in history:
        path = paths[record.application_id]

        if record.from_status is not None:
            if not path or path[-1] != record.from_status:
                path.append(record.from_status)

        if not path or path[-1] != record.to_status:
            path.append(record.to_status)

    journeys = []

    for application in applications:
        path = paths[application.id]

        if not path or path[-1] != application.status:
            path.append(application.status)

        if all(status == "Saved" for status in path):
            continue

        journeys.append({"statuses": path})

    return {
        "total_applications": sum(
            bool(statuses - {"Saved"})
            for statuses in reached.values()
        ),
        "total_oa": sum(
            "OA" in statuses for statuses in reached.values()
        ),
        "total_interviews": sum(
            "Interviewing" in statuses for statuses in reached.values()
        ),
        "total_offers": sum(
            "Offer" in statuses for statuses in reached.values()
        ),
        "journeys": journeys,
        "transitions": [
            {
                "source": row.from_status,
                "target": row.to_status,
                "value": row.value
            }
            for row in rows
        ]
    }