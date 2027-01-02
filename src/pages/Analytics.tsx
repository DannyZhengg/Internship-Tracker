import { useState, useEffect } from 'react'
import TopBar from '../components/TopBar'
import type { RecruitingCycle } from '../types/cycle'
import type { Analytics as AnalyticsData } from '../types/analytics'
import { getAnalytics } from '../api/analytics'
import ApplicationSankey from '../components/ApplicationSankey'
import { useAuth } from '@clerk/react'

type AnalyticsProps = {
    cycle: RecruitingCycle;
}

function Analytics({ cycle }: AnalyticsProps) {
    const { getToken } = useAuth()
    const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)

    useEffect(() => {
        getAnalytics(cycle.id, getToken)
            .then(data => setAnalytics(data))
            .catch(console.error)
    }, [cycle.id, getToken])

    function calculateRate(count: number, total: number) {
        return total === 0
            ? "0%"
            : `${((count / total) * 100).toFixed(1)}%`
    }

    const total = analytics?.total_applications ?? 0
    const oa = analytics?.total_oa ?? 0
    const interviews = analytics?.total_interviews ?? 0
    const offers = analytics?.total_offers ?? 0

    const stats = [
        {
            label: "Applications",
            value: total,
            description: "Total submitted"
        },
        {
            label: "OA rate",
            value: calculateRate(oa, total),
            description: `${oa} online assessments`
        },
        {
            label: "Interview rate",
            value: calculateRate(interviews, total),
            description: `${interviews} applications interviewed`
        },
        {
            label: "Offer rate",
            value: calculateRate(offers, total),
            description: `${offers} offers received`
        }
    ]

    return (
        <main className="main-content">
            <TopBar page="Analytics" />

            <div className="page-content">
                <div className="page-header">
                    <h1>Analytics</h1>
                    <p>{cycle.name} · Recruiting performance</p>
                </div>

                <div className="analytics-stats">
                    {stats.map(stat => (
                        <div
                            className="analytics-stat"
                            key={stat.label}
                        >
                            <span>{stat.label}</span>
                            <h2>{stat.value}</h2>
                            <p>{stat.description}</p>
                        </div>
                    ))}
                </div>

                <section className="analytics-panel">
                    <h2>Application journey</h2>
                    <p>
                        Follow your applications through
                        the recruiting process.
                    </p>

                    <ApplicationSankey
                        journeys={analytics?.journeys ?? []}
                    />
                </section>
            </div>
        </main>
    )
}

export default Analytics