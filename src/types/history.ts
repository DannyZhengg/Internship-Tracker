import type { ApplicationStatus } from './application'

export type CycleSummary = {
    id: string
    name: string
    total_applications: number
    total_interviews: number
    total_offers: number
    status_counts: Record<ApplicationStatus, number>
    artwork_id: string
}