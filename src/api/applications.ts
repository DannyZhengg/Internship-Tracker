import type { Application } from '../types/application'

const API_URL = "http://localhost:8000"

type ApiApplication = {
    id: string;
    cycle_id: string;
    company: string;
    role: string;
    location: string;
    link: string;
    date_applied: string | null;
    notes: string;
    status: Application["status"];
}

function toApplication(data: ApiApplication): Application {
    return {
        id: data.id,
        cycleId: data.cycle_id,
        company: data.company,
        role: data.role,
        location: data.location,
        link: data.link,
        dateApplied: data.date_applied,
        notes: data.notes,
        status: data.status
    }
}

export async function getApplications(cycleId: string): Promise<Application[]> {
    const response = await fetch(
        `${API_URL}/applications?cycle_id=${encodeURIComponent(cycleId)}`
    )

    if (!response.ok) {
        throw new Error("Failed to fetch applications")
    }

    const data: ApiApplication[] = await response.json()

    return data.map(toApplication)
}

export async function createApplication(application: Application): Promise<Application> {
    const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            cycle_id: application.cycleId,
            company: application.company,
            role: application.role,
            location: application.location,
            link: application.link,
            date_applied: application.dateApplied,
            notes: application.notes
        })
    })

    if (!response.ok) {
        throw new Error("Failed to create application")
    }

    return toApplication(await response.json())
}

export async function updateApplication(application: Application): Promise<Application> {
    const response = await fetch(
        `${API_URL}/applications/${application.id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                company: application.company,
                role: application.role,
                location: application.location,
                link: application.link,
                date_applied: application.dateApplied,
                notes: application.notes,
                status: application.status
            })
        }
    )

    if (!response.ok) {
        throw new Error("Failed to update application")
    }

    return toApplication(await response.json())
}

export async function deleteApplication(id: string): Promise<void> {
    const response = await fetch(
        `${API_URL}/applications/${id}`,
        {
            method: "DELETE"
        }
    )

    if (!response.ok) {
        throw new Error("Failed to delete application")
    }
}

export async function updateApplicationStatus(id: string, status: Application["status"]
): Promise<Application> {
    const response = await fetch(
        `${API_URL}/applications/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        }
    )

    if (!response.ok) {
        throw new Error("Failed to update status")
    }

    return toApplication(await response.json())
}