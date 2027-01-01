from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from schemas import CycleCreate, CycleResponse, ApplicationCreate, ApplicationResponse, ApplicationUpdate
from database import get_db
from models import RecruitingCycle
from models import Application
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message:" "Welcome to Pursuit API"}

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

@app.post("/applications", response_model=ApplicationResponse, status_code=201
)
def create_application( data: ApplicationCreate, db: Session = Depends(get_db)
):
    cycle = db.get(RecruitingCycle, data.cycle_id)

    if cycle is None:
        raise HTTPException(
            status_code=404,
            detail="Recruiting cycle not found"
        )

    application = Application(
        **data.model_dump()
    )

    db.add(application)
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

@app.patch("/applications/{application_id}", response_model=ApplicationResponse
)
def update_application(application_id: str, data: ApplicationUpdate, db: Session = Depends(get_db)
):
    application = db.get(Application, application_id)

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    updates = data.model_dump(exclude_unset=True)

    for key, value in updates.items():
        if value is None and key != "date_applied":
            raise HTTPException(
                status_code=422,
                detail=f"{key} cannot be null"
            )

        setattr(application, key, value)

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