import { useState, useEffect } from 'react'
import TopBar from '../components/TopBar'
import HistoryCard from '../components/HistoryCard'
import ArtworkModal from '../components/ArtworkModal'
import { getHistory, updateCycleArtwork } from '../api/history'
import type { CycleSummary } from '../types/history'
import { artworks } from '../data/artworks'
import { getCycleOrder } from '../utils/cycles'
import type { RecruitingCycle } from '../types/cycle'
import { useAuth } from '@clerk/react'

type HistoryProps = {
    cycles: RecruitingCycle[]
    onExploreCycle: (id: string) => void
}

function History({
    cycles: recruitingCycles,
    onExploreCycle
}: HistoryProps) {
    const { getToken } = useAuth()
    const [cycles, setCycles] = useState<CycleSummary[]>([])
    const [selectedCycle, setSelectedCycle] = useState<CycleSummary | null>(null)

    const sortedCycles = [...cycles].sort(
        (a, b) => getCycleOrder(a.name) - getCycleOrder(b.name)
    )

    useEffect(() => {
        let cancelled = false

        getHistory(getToken)
            .then(data => {
                if (!cancelled) {
                    setCycles(data)
                }
            })
            .catch(console.error)

        return () => {
            cancelled = true
        }
    }, [recruitingCycles, getToken])

    async function handleSaveArtwork(artworkId: string) {
        if (!selectedCycle) return

        await updateCycleArtwork(selectedCycle.id, artworkId, getToken)

        setCycles(prev =>
            prev.map(cycle =>
                cycle.id === selectedCycle.id
                    ? { ...cycle, artwork_id: artworkId }
                    : cycle
            )
        )
    }

    return (
        <main className="main-content">
            <TopBar page="History" />

            <div className="page-content">
                <div className="page-header">
                    <h1>History</h1>
                    <p>Every season tells a story.</p>
                </div>

                <div className="history-grid">
                    {sortedCycles.map((cycle, index) => {
                        const artwork = artworks.find(
                            art => art.id === cycle.artwork_id
                        ) ?? artworks[0]

                        return (
                            <HistoryCard
                                key={cycle.id}
                                cycle={cycle}
                                chapter={index + 1}
                                artwork={artwork.image}
                                onCurate={() => setSelectedCycle(cycle)}
                                onExplore={() => onExploreCycle(cycle.id)}
                            />
                        )
                    })}
                </div>
            </div>

            {selectedCycle && (
                <ArtworkModal
                    currentArtwork={selectedCycle.artwork_id}
                    onClose={() => setSelectedCycle(null)}
                    onSave={handleSaveArtwork}
                />
            )}
        </main>
    )
}

export default History