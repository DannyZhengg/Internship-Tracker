import type { Analytics } from '../types/analytics'

const API_URL = "http://localhost:8000"

export async function getAnalytics(
    cycleId: string
): Promise<Analytics> {
    const response = await fetch(
        `${API_URL}/analytics?cycle_id=${encodeURIComponent(cycleId)}`
    )

    if (!response.ok) {
        throw new Error("Failed to fetch analytics")
    }

    return response.json()
}