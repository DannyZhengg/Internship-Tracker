import type { CycleSummary } from '../types/history'

export async function getHistory(): Promise<CycleSummary[]> {
    const response = await fetch("http://localhost:8000/history")

    if (!response.ok) {
        throw new Error("Failed to fetch history")
    }

    return response.json()
}

export async function updateCycleArtwork(
    cycleId: string,
    artworkId: string
): Promise<void> {
    const response = await fetch(
        `http://localhost:8000/cycles/${cycleId}/artwork`,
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