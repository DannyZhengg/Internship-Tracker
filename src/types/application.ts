export type ApplicationStatus =
    | "Saved"
    | "Applied"
    | "OA"
    | "Interviewing"
    | "Offer"
    | "Rejected";
    
export type Application = {
    id: string;
    cycleId: string;
    company: string;
    role: string;
    location: string;
    link: string;
    dateApplied: string | null;
    notes: string;
    status: ApplicationStatus;
}