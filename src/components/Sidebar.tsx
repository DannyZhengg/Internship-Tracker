import { LayoutDashboard, BriefcaseBusiness, ChartNoAxesColumn, History, Calendar, Plus, Settings} from 'lucide-react'
import NavItem from './NavItem'

const workspaceItems = [
  {
    label: "Overview",
    href: "/",
    icon: LayoutDashboard,
    active: true
  },
  {
    label: "Applications",
    href: "/applications",
    icon: BriefcaseBusiness
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: ChartNoAxesColumn
  },
  {
    label: "History",
    href: "/history",
    icon: History
  }
]

const cycleItems = [
    {
        label: "Summer 2027",
        href: "/summer2027",
        icon: Calendar,
    },
    {
        label: "Summer 2026",
        href: "/summer2026",
        icon: Calendar,
    }
]

function Sidebar() {
    return (
        <aside className = "sidebar">
        <div className = "branding">Pursuit. </div>

        <nav className = "sidebar-nav">
          <div className = "nav-section">
            <p className = "section-title"> Workspace </p>

            <ul className = "nav-list">
              {workspaceItems.map((item) => (
                <NavItem
                key={item.href}
                label={item.label}
                href={item.href}
                icon={item.icon}
                active={item.active}
                />
                ))}
            </ul>
          </div>

          <div className = "nav-section">
            <p className = "section-title"> Recruiting Cycles </p>

            <ul className = "nav-list">
              {cycleItems.map((item) => (
                <NavItem
                key={item.href}
                label={item.label}
                href={item.href}
                icon={item.icon}
                />
              ))}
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