import type { LucideIcon} from 'lucide-react'
import { NavLink } from 'react-router-dom'

type NavItemProps = {
    label: string;
    href: string;
    icon: LucideIcon;
}

function NavItem({label, href, icon: Icon}: NavItemProps) {
    return (
        <li>
            <NavLink
                to = {href}
                className={({ isActive }) =>
                    isActive ? "nav-item active" : "nav-item"
                }
                end
            >
                <Icon size={16} />
                {label}
            </NavLink>
        </li>
    )
}

export default NavItem