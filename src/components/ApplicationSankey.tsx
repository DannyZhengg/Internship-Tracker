import { sankey, sankeyLinkHorizontal } from 'd3-sankey'
import type { ApplicationJourney } from '../types/analytics'

type ApplicationSankeyProps = {
    journeys: ApplicationJourney[];
}

type Node = {
    name: string;
    color: string;
    stage: number;
}

type Link = {
    source: number;
    target: number;
    value: number;
}

const colors: Record<string, string> = {
    Applied: "#788b9c",
    OA: "#c9aa65",
    Interviewing: "#799fc2",
    Offer: "#7b9e83",
    Rejected: "#c6817e",
    Pending: "#b5b5ae"
}

const stages: Record<string, number> = {
    Applied: 0,
    OA: 1,
    Interviewing: 2,
    Offer: 3
}

function ApplicationSankey({ journeys }: ApplicationSankeyProps) {
    const nodes: Node[] = []
    const links: Link[] = []
    const indices = new Map<string, number>()

    function getNode(
        key: string,
        name: string,
        status: string,
        stage: number
    ) {
        const existing = indices.get(key)

        if (existing !== undefined) {
            return existing
        }

        const index = nodes.length

        nodes.push({
            name,
            color: colors[status] ?? colors.Pending,
            stage
        })

        indices.set(key, index)

        return index
    }

    function addLink(source: number, target: number) {
        const existing = links.find(
            link =>
                link.source === source &&
                link.target === target
        )

        if (existing) {
            existing.value++
        } else {
            links.push({ source, target, value: 1 })
        }
    }

    for (const journey of journeys) {
        const statuses = journey.statuses.filter(
            status => status !== "Saved"
        )

        if (statuses.length === 0) continue

        let source = getNode(
            "Applied", "Applied", "Applied", 0
        )

        let path = "Applied"
        let stage = 0

        const remaining = statuses[0] === "Applied"
            ? statuses.slice(1)
            : statuses

        for (const status of remaining) {
            stage = Math.max(
                stage + 1,
                stages[status] ?? stage + 1
            )

            path += `/${status}`

            const target = getNode(
                path, status, status, stage
            )

            addLink(source, target)
            source = target
        }

        const finalStatus =
            journey.statuses[journey.statuses.length - 1]

        if (
            finalStatus !== "Offer" &&
            finalStatus !== "Rejected"
        ) {
            const label = finalStatus === "Applied"
                ? "Awaiting response"
                : finalStatus === "Saved"
                    ? "Moved to Saved"
                    : `${finalStatus} pending`

            const target = getNode(
                `${path}/Pending`,
                label,
                "Pending",
                stage + 1
            )

            addLink(source, target)
        }
    }

    if (links.length === 0) {
        return (
            <div className="sankey-empty">
                No submitted applications yet.
            </div>
        )
    }

    const width = 1000
    const height = 520

    const layout = sankey<Node, Link>()
        .nodeWidth(12)
        .nodePadding(35)
        .extent([
            [20, 35],
            [width - 160, height - 25]
        ])

    const graph = layout({ nodes, links })

    // Position nodes according to recruiting stage
    // rather than automatic graph depth.
    const maxStage = Math.max(
        3,
        ...graph.nodes.map(node => node.stage)
    )

    for (const node of graph.nodes) {
        const x = 20 +
            (node.stage / maxStage) * (width - 192)

        node.x0 = x
        node.x1 = x + 12
    }

    layout.update(graph)

    const linkPath = sankeyLinkHorizontal<Node, Link>()

    return (
        <div className="sankey-chart">
            <svg
                viewBox={`0 0 ${width} ${height}`}
                width="100%"
                role="img"
                aria-label="Application journey diagram"
            >
                {graph.links.map((link, index) => {
                    const source = link.source as Node
                    const target = link.target as Node

                    return (
                        <path
                            key={index}
                            d={linkPath(link) ?? ""}
                            fill="none"
                            stroke={target.color}
                            strokeWidth={link.width ?? 0}
                            strokeOpacity={0.35}
                            className="sankey-link"
                        >
                            <title>
                                {source.name} → {target.name}: {link.value}
                            </title>
                        </path>
                    )
                })}

                {graph.nodes.map((node, index) => (
                    <g key={index}>
                        <rect
                            x={node.x0}
                            y={node.y0}
                            width={12}
                            height={(node.y1 ?? 0) - (node.y0 ?? 0)}
                            fill={node.color}
                            rx={2}
                        />

                        <text
                            x={node.x0}
                            y={(node.y0 ?? 0) - 10}
                            fontSize={13}
                            fontWeight={500}
                            fill="var(--color-text)"
                        >
                            {node.name} · {node.value}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    )
}

export default ApplicationSankey