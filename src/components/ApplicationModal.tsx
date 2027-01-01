import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Application } from '../types/application'
import { X } from 'lucide-react'

type ApplicationModalProps = {
    application: Application | null;
    onClose: () => void;
    onSubmit: (application: Application) => void;
    onDelete: (id: string) => void;
    cycleId: string;
}

function ApplicationModal({
    cycleId,
    application,
    onClose,
    onSubmit,
    onDelete
}: ApplicationModalProps) {
    const [company, setCompany] = useState(application?.company ?? "")
    const [role, setRole] = useState(application?.role ?? "")
    const [location, setLocation] = useState(application?.location ?? "")
    const [link, setLink] = useState(application?.link ?? "")
    const [dateApplied, setDateApplied] = useState(application?.dateApplied ?? "")
    const [notes, setNotes] = useState(application?.notes ?? "")

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        if (!company.trim() || !role.trim()) return

        const newApplication: Application = {
            id: application?.id ?? crypto.randomUUID(),
            cycleId: application?.cycleId ?? cycleId,
            company: company.trim(),
            role: role.trim(),
            location: location.trim(),
            link: link.trim(),
            dateApplied: dateApplied || null,
            notes: notes.trim(),
            status: application?.status ?? "Applied"
        }

        onSubmit(newApplication)
    }

    return (
        <div className="modal-overlay">
            <form
                className="application-modal"
                onSubmit={handleSubmit}
            >
                <div className="modal-header">
                    <h2>{application ? "Edit application" : "New application"}</h2>
                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <X size={20} />
                    </button>
                </div>

                <p className="modal-description">
                    {application
                        ? "Update your application details."
                        : "Keep track of your next opportunity."}
                </p>

                <label className="form-field">
                    Company *
                    <input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. OpenAI"
                        required
                    />
                </label>

                <label className="form-field">
                    Role *
                    <input
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Software Engineer Intern"
                        required
                    />
                </label>

                <div className="form-row">
                    <label className="form-field">
                        Location
                        <input
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="San Francisco, CA"
                        />
                    </label>

                    <label className="form-field">
                        Date applied
                        <input
                            type="date"
                            value={dateApplied}
                            onChange={(e) => setDateApplied(e.target.value)}
                        />
                    </label>
                </div>

                <label className="form-field">
                    Job link
                    <input
                        type="url"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="https://..."
                    />
                </label>

                <label className="form-field">
                    Notes
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Anything worth remembering..."
                        rows={3}
                    />
                </label>

                <div className="modal-actions">
                    {application && (
                        <button
                            type="button"
                            className="delete-button"
                            onClick={() => {
                                if (window.confirm("Delete this application?")) {
                                    onDelete(application.id)
                                }
                            }}
                        >
                            Delete
                        </button>
                    )}

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="create-button"
                        disabled={!company.trim() || !role.trim()}
                    >
                        {application ? "Save changes" : "Create application"}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default ApplicationModal