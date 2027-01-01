import { useState } from 'react'
import { Calendar, Ellipsis, Pencil, Trash2 } from 'lucide-react'
import type { RecruitingCycle } from '../types/cycle'

type CycleItemProps = {
    cycle: RecruitingCycle
    active: boolean
    onSelect: () => void
    onRename: (name: string) => void
    onDelete: () => void
}

function CycleItem({
    cycle,
    active,
    onSelect,
    onRename,
    onDelete
}: CycleItemProps) {
    const [menuOpen, setMenuOpen] = useState(false)

    function handleRename() {
        setMenuOpen(false)

        const name = window.prompt("Rename cycle", cycle.name)

        if (name?.trim()) {
            onRename(name.trim())
        }
    }

    function handleDelete() {
        setMenuOpen(false)

        const confirmed = window.confirm(
            `Delete ${cycle.name}? All applications and status history in this cycle will be permanently deleted.`
        )

        if (confirmed) {
            onDelete()
        }
    }

    return (
        <div className={`cycle-item ${active ? "active" : ""}`}>
            <button className="cycle-select" onClick={onSelect}>
                <Calendar size={16} />
                <span>{cycle.name}</span>
            </button>

            <button
                className="cycle-menu-trigger"
                onClick={() => setMenuOpen(prev => !prev)}
                aria-label="Manage cycle"
                aria-expanded={menuOpen}
            >
                <Ellipsis size={16} />
            </button>

            {menuOpen && (
                <div className="cycle-menu">
                    <button onClick={handleRename}>
                        <Pencil size={14} />
                        Rename
                    </button>

                    <button
                        className="cycle-delete"
                        onClick={handleDelete}
                    >
                        <Trash2 size={14} />
                        Delete
                    </button>
                </div>
            )}
        </div>
    )
}

export default CycleItem