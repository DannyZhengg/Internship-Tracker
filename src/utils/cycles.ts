const seasonOrder: Record<string, number> = {
    winter: 0,
    spring: 1,
    summer: 2,
    fall: 3,
    autumn: 3
}

export function getCycleOrder(name: string): number {
    const [season, year] = name.trim().toLowerCase().split(/\s+/)

    if (!year || !Number.isInteger(Number(year)) ||
        seasonOrder[season] === undefined) {
        return Number.MAX_SAFE_INTEGER
    }

    return Number(year) * 4 + seasonOrder[season]
}