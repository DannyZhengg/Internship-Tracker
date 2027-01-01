type TopBarProps = {
    page: string;
}

function TopBar({ page }: TopBarProps) {
    return (
        <header className="top-bar">
            <div className="breadcrumb">
                <span>Workspace</span>
                <span>/</span>
                <span>{page}</span>
            </div>
        </header>
    )
}

export default TopBar