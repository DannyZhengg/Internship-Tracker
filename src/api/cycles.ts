import type { RecruitingCycle } from '../types/cycle'
import { authenticatedFetch } from './client'

type GetToken = () => Promise<string | null>

export async function getCycles(
    getToken: GetToken
): Promise<RecruitingCycle[]> {
    const response = await authenticatedFetch("/cycles", getToken)

    if (!response.ok) {
        throw new Error("Failed to fetch cycles")
    }

    return response.json()
}

export async function createCycle(
    name: string,
    getToken: GetToken
): Promise<RecruitingCycle> {
    const response = await authenticatedFetch("/cycles", getToken, {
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
    name: string,
    getToken: GetToken
): Promise<RecruitingCycle> {
    const response = await authenticatedFetch(`/cycles/${id}`, getToken, {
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

export async function deleteCycle(
    id: string,
    getToken: GetToken
): Promise<void> {
    const response = await authenticatedFetch(`/cycles/${id}`, getToken, {
        method: "DELETE"
    })

    if (!response.ok) {
        throw new Error("Failed to delete cycle")
    }
}