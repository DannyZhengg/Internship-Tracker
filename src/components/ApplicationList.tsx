import type { Application } from '../types/application'
import CompanyLogo from './CompanyLogo'

type ApplicationListProps = {
    applications: Application[];
    onEdit: (application: Application) => void;
}

function ApplicationList({
    applications,
    onEdit
}: ApplicationListProps) {
    return (
        <div className="application-list">
            <table>
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Date applied</th>
                    </tr>
                </thead>

                <tbody>
                    {applications.map(application => (
                        <tr
                            key={application.id}
                            onClick={() => onEdit(application)}
                        >
                            <td>
                                <div className="company-identity">
                                    <CompanyLogo company={application.company} />
                                    {application.company}
                                </div>
                            </td>
                            <td>{application.role}</td>
                            <td>{application.location}</td>
                            <td>
                                <span className={`status-tag ${application.status.toLowerCase()}`}>
                                    {application.status}
                                </span>
                            </td>
                            <td>{application.dateApplied ?? "—"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {applications.length === 0 && (
                <p className="empty-list">
                    No applications found.
                </p>
            )}
        </div>
    )
}

export default ApplicationList