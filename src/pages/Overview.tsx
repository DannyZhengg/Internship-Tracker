import sunrise from '../assets/paintings/sunrise.avif'
import morning from '../assets/paintings/morningOnTheSeine.jpg'
import sunset from '../assets/paintings/sunsetAtTheSeine.jpeg'
import StatCard from '../components/StatCard'
import ActivityRow from '../components/ActivityRow'
import { Calendar, Clock, ArrowRight, Plus } from 'lucide-react'

function Overview() {
  return (
    <main className="main-content">
      <header className="top-bar">
        <div className="breadcrumb">
          <span>Workspace</span>
          <span>/</span>
          <span>Overview</span>
        </div>
      </header>

      <div className="page-content">
        <div className="page-header">
          <h1>Your pursuit.</h1>
          <p>Summer 2027 · 42 applications</p>
        </div>

        <div className="stats-grid">
          <StatCard
              image={sunrise}
              label="Applications"
              value={42}
              description="↑ 12 this week"
          />

          <StatCard
              image={morning}
              label="Interviews"
              value={8}
              description="↑ 3 upcoming"
          />

          <StatCard
              image={sunset}
              label="Offers"
              value={2}
              description="↑ 1 new"
          />
      </div>

      <div className="activity-grid">
        <section className="activity-panel">
            <h2>Upcoming</h2>

            <div className="activity-list">
                <ActivityRow
                    icon={Calendar}
                    company="OpenAI"
                    description="Technical interview"
                    date="Jan 5"
                />

                <ActivityRow
                    icon={Clock}
                    company="Stripe"
                    description="OA deadline"
                    date="Jan 8"
                />
            </div>
        </section>

        <section className="activity-panel">
            <h2>Recent activity</h2>

            <div className="activity-list">
                <ActivityRow
                    icon={ArrowRight}
                    company="Roblox"
                    description="Moved to Interviewing"
                    date="Today"
                />

                <ActivityRow
                    icon={Plus}
                    company="NVIDIA"
                    description="Application added"
                    date="Yesterday"
                />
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