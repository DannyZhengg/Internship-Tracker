type StatCardProps = {
    image: string;
    label: string;
    value: number;
    description: string;
}

function StatCard({
    image,
    label,
    value,
    description
}: StatCardProps) {
    return (
        <div
            className="stat-card"
            style={{ backgroundImage: `url(${image})` }}>
            <div className="stat-panel">
                <span>{label}</span>
                <h2>{value}</h2>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default StatCard