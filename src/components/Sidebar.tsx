import {
    LayoutDashboard,
    BriefcaseBusiness,
    ChartNoAxesColumn,
    History,
    Calendar,
    Plus,
    Settings
} from 'lucide-react'
import NavItem from './NavItem'
import type { RecruitingCycle } from '../types/cycle'
import CycleItem from './CycleItem'
import { NavLink } from 'react-router-dom'
import { UserButton, useUser } from '@clerk/react'

const workspaceItems = [
    {
        label: "Overview",
        href: "/",
        icon: LayoutDashboard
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

type SidebarProps = {
    cycles: RecruitingCycle[];
    activeCycleId: string;
    onSelectCycle: (id: string) => void;
    onCreateCycle: (name: string) => void;
    onRenameCycle: (id: string, name: string) => void
    onDeleteCycle: (id: string) => void
}

function Sidebar({
    cycles,
    activeCycleId,
    onSelectCycle,
    onCreateCycle,
    onRenameCycle,
    onDeleteCycle
}: SidebarProps) {
    const { user } = useUser()

    function handleNewCycle() {
        const name = window.prompt("Enter recruiting cycle name")

        if (!name?.trim()) return

        onCreateCycle(name.trim())
    }

    return (
        <aside className="sidebar">
            <div className="branding">Pursuit.</div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <p className="section-title">Workspace</p>

                    <ul className="nav-list">
                        {workspaceItems.map(item => (
                            <NavItem
                                key={item.href}
                                label={item.label}
                                href={item.href}
                                icon={item.icon}
                            />
                        ))}
                    </ul>
                </div>

                <div className="nav-section">
                    <p className="section-title">
                        Recruiting Cycles
                    </p>

                    <ul className="nav-list">
                        {cycles.map(cycle => (
                            <li key={cycle.id}>
                                <CycleItem
                                    cycle={cycle}
                                    active={activeCycleId === cycle.id}
                                    onSelect={() => onSelectCycle(cycle.id)}
                                    onRename={name => onRenameCycle(cycle.id, name)}
                                    onDelete={() => onDeleteCycle(cycle.id)}
                                />
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        className="nav-item"
                        onClick={handleNewCycle}
                    >
                        <Plus size={16} />
                        New cycle
                    </button>
                </div>
            </nav>

            <NavLink
                to="/settings"
                className="nav-item settings"
            >
                <Settings size={16} />
                Settings
            </NavLink>

            <div className="sidebar-profile">
                <UserButton />

                <div className="profile-info">
                    <span className="profile-name">
                        {user?.fullName || "My account"}
                    </span>

                    <span className="profile-email">
                        {user?.primaryEmailAddress?.emailAddress}
                    </span>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar