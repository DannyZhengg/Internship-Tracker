import TopBar from '../components/TopBar'
import {
    Columns3,
    List,
    Search,
    SlidersHorizontal,
    Plus
} from 'lucide-react'
import KanbanColumn from '../components/KanbanColumn'
import {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication as deleteApplicationApi,
    updateApplicationStatus
} from '../api/applications'
import type { Application, ApplicationStatus } from '../types/application'
import { useState, useEffect } from 'react'
import ApplicationModal from '../components/ApplicationModal'
import {
    DndContext,
    pointerWithin,
    type DragEndEvent
} from '@dnd-kit/core'
import ApplicationList from '../components/ApplicationList'
import type { RecruitingCycle } from '../types/cycle'
import { useAuth } from '@clerk/react'

const statuses: ApplicationStatus[] = [
    "Saved",
    "Applied",
    "OA",
    "Interviewing",
    "Offer",
    "Rejected",
]

type ApplicationsProps = {
    cycle: RecruitingCycle;
}

function Applications({ cycle }: ApplicationsProps) {
    const { getToken } = useAuth()
    const [applications, setApplications] = useState<Application[]>([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
    const query = searchQuery.trim().toLowerCase()
    const [isFilterOpen, setIsFilterOpen] = useState(false)
    const [selectedStatuses, setSelectedStatuses] = useState<ApplicationStatus[]>([])
    const [view, setView] = useState<"board" | "list">("board")

    useEffect(() => {
        getApplications(cycle.id, getToken)
            .then(data => setApplications(data))
            .catch(console.error)
    }, [cycle.id, getToken])

    const filteredApplications = applications.filter(application => {
        const matchesSearch =
            application.company.toLowerCase().includes(query) ||
            application.role.toLowerCase().includes(query) ||
            application.location.toLowerCase().includes(query)

        const matchesStatus =
            selectedStatuses.length === 0 ||
            selectedStatuses.includes(application.status)

        return matchesSearch && matchesStatus
    })

    function openCreateModal() {
        setSelectedApplication(null)
        setIsModalOpen(true)
    }

    function openEditModal(application: Application) {
        setSelectedApplication(application)
        setIsModalOpen(true)
    }

    function closeModal() {
        setIsModalOpen(false)
        setSelectedApplication(null)
    }

    async function saveApplication(application: Application) {
        try {
            if (selectedApplication) {
                const updated = await updateApplication(application, getToken)

                setApplications(prev =>
                    prev.map(app =>
                        app.id === updated.id ? updated : app
                    )
                )
            } else {
                const created = await createApplication(application, getToken)

                setApplications(prev => [...prev, created])
            }

            closeModal()
        } catch (error) {
            console.error(error)
            alert("Failed to save application")
        }
    }

    async function deleteApplication(id: string) {
        try {
            await deleteApplicationApi(id, getToken)

            setApplications(prev =>
                prev.filter(app => app.id !== id)
            )

            closeModal()
        } catch (error) {
            console.error(error)
            alert("Failed to delete application")
        }
    }

    async function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event

        if (!over) return

        const applicationId = String(active.id)
        const newStatus = statuses.find(status => status === over.id)

        if (!newStatus) return

        const application = applications.find(
            app => app.id === applicationId
        )

        if (!application || application.status === newStatus) return

        try {
            const updated = await updateApplicationStatus(
                applicationId,
                newStatus,
                getToken
            )

            setApplications(prev =>
                prev.map(app =>
                    app.id === updated.id ? updated : app
                )
            )
        } catch (error) {
            console.error(error)
            alert("Failed to update application status")
        }
    }

    function toggleStatus(status: ApplicationStatus) {
        setSelectedStatuses(prev =>
            prev.includes(status)
                ? prev.filter(s => s !== status)
                : [...prev, status]
        )
    }

    return (
        <main className="main-content">
            <TopBar page="Applications" />

            <div className="page-content">
                <div className="page-header">
                    <h1>Applications</h1>
                    <p>{cycle.name} · {applications.length} applications</p>
                </div>

                <div className="applications-toolbar">
                    <div className="view-toggle">
                        <button
                            className={`view-button ${view === "board" ? "active" : ""}`}
                            onClick={() => setView("board")}
                        >
                            <Columns3 size={16} />
                            Board
                        </button>

                        <button
                            className={`view-button ${view === "list" ? "active" : ""}`}
                            onClick={() => setView("list")}
                        >
                            <List size={16} />
                            List
                        </button>
                    </div>

                    <div className="search-box">
                        <Search size={16} />
                        <input
                            type="text"
                            placeholder="Search applications..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-container">
                        <button
                            className="filter-button"
                            onClick={() => setIsFilterOpen(prev => !prev)}
                        >
                            <SlidersHorizontal size={16} />
                            Filter
                            {selectedStatuses.length > 0 &&
                                ` (${selectedStatuses.length})`}
                        </button>

                        {isFilterOpen && (
                            <div className="filter-dropdown">
                                <div className="filter-header">
                                    <strong>Status</strong>
                                    <button
                                        onClick={() => setSelectedStatuses([])}
                                    >
                                        Clear
                                    </button>
                                </div>

                                {statuses.map(status => (
                                    <label key={status} className="filter-option">
                                        <input
                                            type="checkbox"
                                            checked={selectedStatuses.includes(status)}
                                            onChange={() => toggleStatus(status)}
                                        />
                                        {status}
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    <button
                        className="new-application-button"
                        onClick={openCreateModal}
                    >
                        <Plus size={16} />
                        New application
                    </button>
                </div>

                {view === "board" ? (
                    <DndContext
                        collisionDetection={pointerWithin}
                        onDragEnd={handleDragEnd}
                    >
                        <div className="kanban-board">
                            {statuses.filter(status =>
                                selectedStatuses.length === 0 ||
                                selectedStatuses.includes(status)
                            ).map(status => (
                                <KanbanColumn
                                    key={status}
                                    status={status}
                                    applications={filteredApplications.filter(
                                        application => application.status === status
                                    )}
                                    onEdit={openEditModal}
                                />
                            ))}
                        </div>
                    </DndContext>
                ) : (
                    <ApplicationList
                        applications={filteredApplications}
                        onEdit={openEditModal}
                    />
                )}
            </div>

            {isModalOpen && (
                <ApplicationModal
                    cycleId={cycle.id}
                    application={selectedApplication}
                    onClose={closeModal}
                    onSubmit={saveApplication}
                    onDelete={deleteApplication}
                />
            )}
        </main>
    )
}

export default Applications