import type { LucideIcon } from 'lucide-react'

type ActivityRowProps = {
    icon: LucideIcon;
    company: string;
    description: string;
    date: string;
}

function ActivityRow({
    icon: Icon,
    company,
    description,
    date
}: ActivityRowProps) {
    return (
        <div className="activity-row">
            <div className="activity-icon">
                <Icon size={18} />
            </div>

            <div className="activity-info">
                <h3>{company}</h3>
                <p>{description}</p>
            </div>

            <span className="activity-date">{date}</span>
        </div>
    )
}

export default ActivityRow