import { LayoutDashboard, BriefcaseBusiness, ChartNoAxesColumn, History, Calendar, Plus, Settings} from 'lucide-react'
import NavItem from './NavItem'

function Sidebar() {
    return (
        <aside className = "sidebar">
        <div className = "branding">Pursuit. </div>

        <nav className = "sidebar-nav">
          <div className = "nav-section">
            <p className = "section-title"> Workspace </p>

            <ul className = "nav-list">
              <NavItem
                label="Overview"
                href="/"
                icon={LayoutDashboard}
                active={true}
                />

              <NavItem
                label="Applications"
                href="/applications"
                icon={BriefcaseBusiness}
                active={false}
                />

              <NavItem
                label="Analytics"
                href="/analytics"
                icon={ChartNoAxesColumn}
                active={false}
                />

              <NavItem
                label="History"
                href="/history"
                icon={History}
                active={false}
                />
            </ul>
          </div>

          <div className = "nav-section">
            <p className = "section-title"> Recruiting Cycles </p>

            <ul className = "nav-list">
              <NavItem
                label="Summer 2027"
                href="/summer2027"
                icon={Calendar}
                active={false}
                />

              <NavItem
                label="Summer 2026"
                href="/summer2026"
                icon={Calendar}
                active={false}
                />

              <li>
              <button type="button" className="nav-item new-cycle">
                <Plus size={16} /> New cycle
              </button>
            </li>
            </ul>
          </div>
        </nav>

        <a href="/settings" className="nav-item settings">
          <Settings size={16} /> Settings
        </a>

      </aside>
    )
}

export default Sidebar