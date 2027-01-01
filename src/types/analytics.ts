import type { ApplicationStatus } from './application'

export type StatusTransition = {
    source: ApplicationStatus;
    target: ApplicationStatus;
    value: number;
}

export type ApplicationJourney = {
    statuses: ApplicationStatus[];
}

export type Analytics = {
    total_applications: number;
    total_oa: number;
    total_interviews: number;
    total_offers: number;
    transitions: StatusTransition[];
    journeys: ApplicationJourney[];
}