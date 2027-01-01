from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select, func, delete
from auth import get_current_user_id, CLERK_AUTHORIZED_PARTY


from schemas import (
    CycleCreate,
    CycleResponse,
    CycleUpdate,
    CycleArtworkUpdate,
    ApplicationCreate,
    ApplicationResponse,
    ApplicationUpdate,
    AnalyticsResponse,
    CycleSummary
)

from database import get_db
from models import RecruitingCycle, Application, ApplicationStatusHistory
from auth import get_current_user_id


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[CLERK_AUTHORIZED_PARTY],
    allow_methods=["*"],
    allow_headers=["*"],
)


# Ownership helpers

def get_owned_cycle(
    cycle_id: str,
    user_id: str,
    db: Session
) -> RecruitingCycle:
    cycle = db.scalar(
        select(RecruitingCycle).where(
            RecruitingCycle.id == cycle_id,
            RecruitingCycle.user_id == user_id
        )
    )

    if cycle is None:
        raise HTTPException(
            status_code=404,
            detail="Recruiting cycle not found"
        )

    return cycle


def get_owned_application(
    application_id: str,
    user_id: str,
    db: Session
) -> Application:
    application = db.scalar(
        select(Application)
        .join(RecruitingCycle)
        .where(
            Application.id == application_id,
            RecruitingCycle.user_id == user_id
        )
    )

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    return application


# General endpoints

@app.get("/")
def root():
    return {"message": "Welcome to Pursuit API"}


@app.get("/me")
def get_me(
    user_id: str = Depends(get_current_user_id)
):
    return {"user_id": user_id}


# Recruiting cycles

@app.get("/cycles", response_model=list[CycleResponse])
def get_cycles(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    return db.scalars(
        select(RecruitingCycle).where(
            RecruitingCycle.user_id == user_id
        )
    ).all()


@app.post("/cycles", response_model=CycleResponse, status_code=201)
def create_cycle(
    data: CycleCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    season_artworks = {
        "spring": "springtime",
        "summer": "cliff-walk",
        "fall": "haystacks",
        "autumn": "haystacks",
        "winter": "winter-road"
    }

    name = data.name.strip()

    if not name:
        raise HTTPException(
            status_code=422,
            detail="Cycle name cannot be empty"
        )

    season = name.lower().split()[0]

    cycle = RecruitingCycle(
        name=name,
        user_id=user_id,
        artwork_id=season_artworks.get(season, "cliff-walk")
    )

    db.add(cycle)
    db.commit()
    db.refresh(cycle)

    return cycle


@app.patch("/cycles/{cycle_id}/artwork", response_model=CycleResponse)
def update_cycle_artwork(
    cycle_id: str,
    data: CycleArtworkUpdate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    cycle = get_owned_cycle(cycle_id, user_id, db)

    cycle.artwork_id = data.artwork_id

    db.commit()
    db.refresh(cycle)

    return cycle


@app.patch("/cycles/{cycle_id}", response_model=CycleResponse)
def update_cycle(
    cycle_id: str,
    data: CycleUpdate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    cycle = get_owned_cycle(cycle_id, user_id, db)

    name = data.name.strip()

    if not name:
        raise HTTPException(
            status_code=422,
            detail="Cycle name cannot be empty"
        )

    cycle.name = name

    db.commit()
    db.refresh(cycle)

    return cycle


@app.delete("/cycles/{cycle_id}", status_code=204)
def delete_cycle(
    cycle_id: str,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    cycle = get_owned_cycle(cycle_id, user_id, db)

    application_ids = select(Application.id).where(
        Application.cycle_id == cycle_id
    )

    db.execute(
        delete(ApplicationStatusHistory).where(
            ApplicationStatusHistory.application_id.in_(
                application_ids
            )
        )
    )

    db.execute(
        delete(Application).where(
            Application.cycle_id == cycle_id
        )
    )

    db.delete(cycle)
    db.commit()


# Applications

@app.post(
    "/applications",
    response_model=ApplicationResponse,
    status_code=201
)
def create_application(
    data: ApplicationCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    get_owned_cycle(data.cycle_id, user_id, db)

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


@app.get(
    "/applications",
    response_model=list[ApplicationResponse]
)
def get_applications(
    cycle_id: str,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    get_owned_cycle(cycle_id, user_id, db)

    statement = select(Application).where(
        Application.cycle_id == cycle_id
    )

    return db.scalars(statement).all()


@app.patch(
    "/applications/{application_id}",
    response_model=ApplicationResponse
)
def update_application(
    application_id: str,
    data: ApplicationUpdate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    application = get_owned_application(
        application_id, user_id, db
    )

    old_status = application.status

    updates = data.model_dump(exclude_unset=True)

    allowed_fields = {
        "company",
        "role",
        "location",
        "link",
        "date_applied",
        "notes",
        "status"
    }

    for key, value in updates.items():
        if key not in allowed_fields:
            raise HTTPException(
                status_code=422,
                detail=f"{key} cannot be updated"
            )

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
def delete_application(
    application_id: str,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    application = get_owned_application(
        application_id, user_id, db
    )

    db.execute(
        delete(ApplicationStatusHistory).where(
            ApplicationStatusHistory.application_id == application.id
        )
    )

    db.delete(application)
    db.commit()


# Analytics helper

def calculate_analytics(cycle_id: str, db: Session):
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
            reached[record.application_id].add(
                record.from_status
            )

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
            "OA" in statuses
            for statuses in reached.values()
        ),
        "total_interviews": sum(
            "Interviewing" in statuses
            for statuses in reached.values()
        ),
        "total_offers": sum(
            "Offer" in statuses
            for statuses in reached.values()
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


# Analytics endpoint

@app.get("/analytics", response_model=AnalyticsResponse)
def get_analytics(
    cycle_id: str,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    get_owned_cycle(cycle_id, user_id, db)

    return calculate_analytics(cycle_id, db)


# History endpoint

@app.get("/history", response_model=list[CycleSummary])
def get_history(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user_id)
):
    cycles = db.scalars(
        select(RecruitingCycle).where(
            RecruitingCycle.user_id == user_id
        )
    ).all()

    summaries = []

    for cycle in cycles:
        analytics = calculate_analytics(cycle.id, db)

        applications = db.scalars(
            select(Application).where(
                Application.cycle_id == cycle.id
            )
        ).all()

        status_counts = {
            "Saved": 0,
            "Applied": 0,
            "OA": 0,
            "Interviewing": 0,
            "Offer": 0,
            "Rejected": 0
        }

        for application in applications:
            status_counts[application.status] += 1

        summaries.append({
            "id": cycle.id,
            "name": cycle.name,
            "total_applications": analytics["total_applications"],
            "total_interviews": analytics["total_interviews"],
            "total_offers": analytics["total_offers"],
            "status_counts": status_counts,
            "artwork_id": cycle.artwork_id
        })

    return summaries