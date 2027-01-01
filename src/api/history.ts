import type { CycleSummary } from '../types/history'
import { authenticatedFetch } from './client'

type GetToken = () => Promise<string | null>

export async function getHistory(
    getToken: GetToken
): Promise<CycleSummary[]> {
    const response = await authenticatedFetch(
        "/history",
        getToken
    )

    if (!response.ok) {
        throw new Error("Failed to fetch history")
    }

    return response.json()
}

export async function updateCycleArtwork(
    cycleId: string,
    artworkId: string,
    getToken: GetToken
): Promise<void> {
    const response = await authenticatedFetch(
        `/cycles/${cycleId}/artwork`,
        getToken,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                artwork_id: artworkId
            })
        }
    )

    if (!response.ok) {
        throw new Error("Failed to update artwork")
    }
}