import type { LucideIcon} from 'lucide-react'

type NavItemProps = {
    label: string
    href: string
    icon: LucideIcon
    active?: boolean
}

function NavItem({label, href, icon: Icon, active = false}: NavItemProps) {
    return (
        <li>
            <a
                href={href}
                className={active ? "nav-item active" : "nav-item"}
            >
                <Icon size={16} />
                {label}
            </a>
        </li>
    )
}

export default NavItem