import type { Application } from '../types/application'
import { useDraggable } from '@dnd-kit/core'
import { GripVertical } from 'lucide-react'
import CompanyLogo from './CompanyLogo'

type ApplicationCardProps = {
    application: Application;
    onClick: () => void;
}

function ApplicationCard({
    application,
    onClick
}: ApplicationCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        isDragging
    } = useDraggable({
        id: application.id
    })

    const style = {
        transform: transform
            ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
            : undefined,
        zIndex: isDragging ? 10 : undefined,
        position: "relative" as const
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="application-card"
            onClick={onClick}
        >
            <div className="application-card-header">
                <div className="company-identity">
                    <CompanyLogo company={application.company} />
                    <h3>{application.company}</h3>
                </div>

                <button
                    type="button"
                    className="drag-handle"
                    aria-label="Drag application"
                    onClick={e => e.stopPropagation()}
                    {...listeners}
                    {...attributes}
                >
                    <GripVertical size={16} />
                </button>
            </div>

            <p>{application.role}</p>
            <span>{application.location}</span>
            <span>{application.dateApplied ?? "Not applied"}</span>
        </div>
    )
}

export default ApplicationCard