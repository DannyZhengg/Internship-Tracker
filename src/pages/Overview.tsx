import sunrise from '../assets/paintings/sunrise.avif'
import morning from '../assets/paintings/morningOnTheSeine.jpg'
import sunset from '../assets/paintings/sunsetAtTheSeine.jpeg'
import StatCard from '../components/StatCard'
import ActivityRow from '../components/ActivityRow'
import TopBar from '../components/TopBar'
import { useState, useEffect } from 'react'
import type { RecruitingCycle } from '../types/cycle'
import type { Application } from '../types/application'
import { getApplications } from '../api/applications'
import { Plus } from 'lucide-react'
import { useAuth } from '@clerk/react'

type OverviewProps = {
    cycle: RecruitingCycle;
}

function Overview({ cycle }: OverviewProps) {
    const { getToken } = useAuth()
    const [applications, setApplications] = useState<Application[]>([])

    useEffect(() => {
        getApplications(cycle.id, getToken)
            .then(data => setApplications(data))
            .catch(console.error)
    }, [cycle.id, getToken])

    const totalApplications = applications.filter(
        app => app.status !== "Saved"
    ).length

    const totalInterviews = applications.filter(
        app => app.status === "Interviewing"
    ).length

    const totalOffers = applications.filter(
        app => app.status === "Offer"
    ).length

    const recentApplications = applications
        .filter(app => app.dateApplied !== null && app.status !== "Saved")
        .sort((a, b) =>
            (b.dateApplied ?? "").localeCompare(a.dateApplied ?? "")
        )
        .slice(0, 3)

    return (
        <main className="main-content">
            <TopBar page="Overview" />

            <div className="page-content">
                <div className="page-header">
                    <h1>Your pursuit.</h1>
                    <p>{cycle.name} · {totalApplications} applications</p>
                </div>

                <div className="stats-grid">
                    <StatCard
                        image={sunrise}
                        label="Applications"
                        value={totalApplications}
                        description="Total submitted"
                    />

                    <StatCard
                        image={morning}
                        label="Interviews"
                        value={totalInterviews}
                        description="Currently interviewing"
                    />

                    <StatCard
                        image={sunset}
                        label="Offers"
                        value={totalOffers}
                        description="Offers received"
                    />
                </div>

                <div className="activity-grid">
                    <section className="activity-panel">
                        <h2>Upcoming</h2>

                        <div className="activity-list">
                            <p className="empty-activity">
                                No upcoming events.
                            </p>
                        </div>
                    </section>

                    <section className="activity-panel">
                        <h2>Recent applications</h2>

                        <div className="activity-list">
                            {recentApplications.map(app => (
                                <ActivityRow
                                    key={app.id}
                                    icon={Plus}
                                    company={app.company}
                                    description="Application submitted"
                                    date={app.dateApplied ?? ""}
                                />
                            ))}

                            {recentApplications.length === 0 && (
                                <p className="empty-activity">
                                    No recent applications.
                                </p>
                            )}
                        </div>
                    </section>
                </div>

                <footer className="overview-quote">
                    <p className="quote-chinese">千里之行，始于足下。</p>
                    <p className="quote-english">
                        A journey of a thousand miles begins with a single step.
                    </p>
                    <span className="quote-author">老子 · 道德经</span>
                </footer>
            </div>
        </main>
    )
}

export default Overview