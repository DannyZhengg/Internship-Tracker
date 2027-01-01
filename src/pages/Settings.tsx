import TopBar from '../components/TopBar'
import CycleItem from '../components/CycleItem'
import type { RecruitingCycle } from '../types/cycle'
import { Sun, Moon, Monitor } from 'lucide-react'
import type { Theme } from '../types/theme'

type SettingsProps = {
    cycles: RecruitingCycle[]
    activeCycleId: string
    onSelectCycle: (id: string) => void
    onRenameCycle: (id: string, name: string) => void
    onDeleteCycle: (id: string) => void
    theme: Theme
    onThemeChange: (theme: Theme) => void
}

const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor }
] as const

function Settings({
    cycles,
    activeCycleId,
    onSelectCycle,
    onRenameCycle,
    onDeleteCycle,
    theme,
    onThemeChange
}: SettingsProps) {
    return (
        <main className="main-content">
            <TopBar page="Settings" />

            <div className="page-content">
                <div className="page-header">
                    <h1>Settings</h1>
                    <p>Manage your workspace.</p>
                </div>

                <section className="settings-panel">
                    <h2>Appearance</h2>
                    <p>Choose how Pursuit looks on your device.</p>

                    <div className="theme-options">
                        {themeOptions.map(option => (
                            <button
                                key={option.value}
                                className={`theme-option ${
                                    theme === option.value ? "selected" : ""
                                }`}
                                onClick={() => onThemeChange(option.value)}
                                aria-pressed={theme === option.value}
                            >
                                <option.icon size={20} />
                                <span>{option.label}</span>
                            </button>
                        ))}
                    </div>
                </section>
                
                <section className="settings-panel">
                    <h2>Recruiting cycles</h2>
                    <p>Manage your recruiting seasons.</p>

                    <div className="settings-cycles">
                        {cycles.map(cycle => (
                            <CycleItem
                                key={cycle.id}
                                cycle={cycle}
                                active={cycle.id === activeCycleId}
                                onSelect={() => onSelectCycle(cycle.id)}
                                onRename={name =>
                                    onRenameCycle(cycle.id, name)
                                }
                                onDelete={() => onDeleteCycle(cycle.id)}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Settings