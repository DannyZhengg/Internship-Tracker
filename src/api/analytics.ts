import type { Analytics } from '../types/analytics'
import { authenticatedFetch } from './client'

type GetToken = () => Promise<string | null>

export async function getAnalytics(
    cycleId: string,
    getToken: GetToken
): Promise<Analytics> {
    const response = await authenticatedFetch(
        `/analytics?cycle_id=${encodeURIComponent(cycleId)}`,
        getToken
    )

    if (!response.ok) {
        throw new Error("Failed to fetch analytics")
    }

    return response.json()
}