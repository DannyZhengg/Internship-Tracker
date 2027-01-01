import { useState } from 'react'
import { X, Check } from 'lucide-react'
import { artworks } from '../data/artworks'

type ArtworkModalProps = {
    currentArtwork: string
    onClose: () => void
    onSave: (artworkId: string) => Promise<void>
}

function ArtworkModal({
    currentArtwork,
    onClose,
    onSave
}: ArtworkModalProps) {
    const [selected, setSelected] = useState(currentArtwork)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")

    async function handleSave() {
        setSaving(true)
        setError("")

        try {
            await onSave(selected)
            onClose()
        } catch {
            setError("Failed to save artwork. Please try again.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="artwork-modal-overlay">
            <div className="artwork-modal">
                <div className="artwork-modal-header">
                    <div>
                        <h2>Curate your chapter</h2>
                        <p>Choose an artwork to represent your journey.</p>
                    </div>

                    <button onClick={onClose} disabled={saving}>
                        <X size={20} />
                    </button>
                </div>

                <div className="artwork-grid">
                    {artworks.map(artwork => (
                        <button
                            key={artwork.id}
                            disabled={saving}
                            className={`artwork-option ${
                                selected === artwork.id ? "selected" : ""
                            }`}
                            onClick={() => setSelected(artwork.id)}
                        >
                            <img src={artwork.image} alt={artwork.title} />

                            <div className="artwork-info">
                                <div>
                                    <h4>{artwork.title}</h4>
                                    <span>{artwork.season}</span>
                                </div>

                                {selected === artwork.id && (
                                    <Check size={18} />
                                )}
                            </div>
                        </button>
                    ))}
                </div>

                {error && <p role="alert">{error}</p>}

                <div className="artwork-modal-footer">
                    <button onClick={onClose} disabled={saving}>
                        Cancel
                    </button>
                    <button onClick={handleSave} disabled={saving}>
                        {saving ? "Saving..." : "Save artwork"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ArtworkModal