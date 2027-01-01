import type { CycleSummary } from '../types/history'
import type { ApplicationStatus } from '../types/application'
import { ArrowUpRight, Palette } from 'lucide-react'

const colors: Record<ApplicationStatus, string> = {
    Saved: "#b5b5ae",
    Applied: "#788b9c",
    OA: "#c9aa65",
    Interviewing: "#799fc2",
    Offer: "#7b9e83",
    Rejected: "#c6817e"
}

type HistoryCardProps = {
    cycle: CycleSummary
    chapter: number
    artwork: string
    onCurate: () => void
    onExplore: () => void
}

function HistoryCard({
    cycle,
    chapter,
    artwork,
    onCurate,
    onExplore
}: HistoryCardProps) {
    const total = Object.values(cycle.status_counts)
        .reduce((sum, count) => sum + count, 0)

    const offerRate = cycle.total_applications === 0
        ? 0
        : cycle.total_offers / cycle.total_applications * 100

    const stats = [
        { label: "Applications", value: cycle.total_applications },
        { label: "Interviews", value: cycle.total_interviews },
        { label: "Offers", value: cycle.total_offers }
    ]

    return (
        <article className="history-card">
            <div className="history-artwork">
                <img src={artwork} alt="" />

                <span className="history-chapter">
                    Chapter {String(chapter).padStart(2, "0")}
                </span>

                <button
                    className="history-curate"
                    onClick={onCurate}
                    title="Curate your chapter"
                >
                    <Palette size={15} />
                    Curate
                </button>
            </div>

            <div className="history-card-content">
                <div className="history-card-heading">
                    <div>
                        <h2>{cycle.name}</h2>
                        <p>Recruiting season</p>
                    </div>
                    <ArrowUpRight size={20} />
                </div>

                <div className="history-stats">
                    {stats.map(stat => (
                        <div key={stat.label}>
                            <span>{stat.label}</span>
                            <h3>{stat.value}</h3>
                        </div>
                    ))}
                </div>

                <div className="history-bar">
                    {Object.entries(cycle.status_counts)
                        .filter(([, count]) => count > 0)
                        .map(([status, count]) => (
                            <div
                                key={status}
                                className="history-bar-segment"
                                title={`${status}: ${count}`}
                                style={{
                                    flex: count,
                                    backgroundColor: colors[status as ApplicationStatus],
                                    boxShadow: `0 0 8px ${colors[status as ApplicationStatus]}80`
                                }}
                            />
                        ))}
                    {total === 0 && (
                        <div className="history-bar-empty" />
                    )}
                </div>

                <button className="history-explore" onClick={onExplore}>
                    Explore season
                    <ArrowUpRight size={14} />
                </button>
            </div>
        </article>
    )
}

export default HistoryCard