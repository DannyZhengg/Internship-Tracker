import type {
    Application,
    ApplicationStatus
} from '../types/application'
import ApplicationCard from './ApplicationCard'
import { useDroppable } from '@dnd-kit/core'
import theMagpie from '../assets/paintings/theMagpie.jpg'
import seineAtArgenteuil from '../assets/paintings/seineAtArgenteuil.jpg'
import artistsGarden from '../assets/paintings/artistsGarden.jpg'
import wheatField from '../assets/paintings/wheatField.jpg'
import waterLilyPond from '../assets/paintings/waterLilyPond.jpg'
import poppies from '../assets/paintings/poppies.jpg'

type KanbanColumnProps = {
    status: ApplicationStatus;
    applications: Application[];
    onEdit: (application: Application) => void;
}

const columnPaintings: Record<ApplicationStatus, string> = {
    Saved: theMagpie,
    Applied: seineAtArgenteuil,
    OA: artistsGarden,
    Interviewing: wheatField,
    Offer: waterLilyPond,
    Rejected: poppies
}

function KanbanColumn({
    status,
    applications,
    onEdit
}: KanbanColumnProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: status
    })

    return (
        <section
            ref={setNodeRef}
            className={`kanban-column ${isOver ? "drag-over" : ""}`}
        >
            <div
                className="column-header"
                style={{
                    backgroundImage: `url(${columnPaintings[status]})`
                }}
            >
                <div className="column-label">
                    <h2>{status}</h2>
                    <span>{applications.length}</span>
                </div>
            </div>

            <div className="column-content">
                {applications.map(application => (
                    <ApplicationCard
                        key={application.id}
                        application={application}
                        onClick={() => onEdit(application)}
                    />
                ))}
            </div>
        </section>
    )
}

export default KanbanColumn