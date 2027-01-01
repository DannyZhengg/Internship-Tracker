import type { RecruitingCycle } from '../types/cycle'

const API_URL = "http://localhost:8000"

export async function getCycles(): Promise<RecruitingCycle[]> {
    const response = await fetch(`${API_URL}/cycles`)

    if (!response.ok) {
        throw new Error("Failed to fetch cycles")
    }

    return response.json()
}

export async function createCycle(
    name: string
): Promise<RecruitingCycle> {
    const response = await fetch(`${API_URL}/cycles`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    })

    if (!response.ok) {
        throw new Error("Failed to create cycle")
    }

    return response.json()
}

export async function renameCycle(
    id: string,
    name: string
): Promise<RecruitingCycle> {
    const response = await fetch(`${API_URL}/cycles/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    })

    if (!response.ok) {
        throw new Error("Failed to rename cycle")
    }

    return response.json()
}

export async function deleteCycle(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/cycles/${id}`, {
        method: "DELETE"
    })

    if (!response.ok) {
        throw new Error("Failed to delete cycle")
    }
}