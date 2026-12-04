import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import StationCard from '../components/StationCard.jsx'

export default function StationListPage({
  stations,
  archivedStations,
  onAdd,
  onEdit,
  onArchive,
  onRestore,
}) {
  const [showArchived, setShowArchived] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef(null)
  const filterButtonRef = useRef(null)
  const visibleStations = showArchived ? archivedStations : stations

  useEffect(() => {
    if (!filterOpen) return undefined

    function closeOnOutsideClick(event) {
      if (!filterRef.current?.contains(event.target)) setFilterOpen(false)
    }

    function closeOnEscape(event) {
      if (event.key !== 'Escape') return
      setFilterOpen(false)
      filterButtonRef.current?.focus()
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [filterOpen])

  return (
    <main className="station-list-page">
      <div className="station-list-toolbar">
        <div className="station-filter" ref={filterRef}>
          <button
            ref={filterButtonRef}
            className="station-filter-button"
            type="button"
            aria-label={`Filter station: ${showArchived ? 'Arsip' : 'Aktif'}`}
            title="Filter station"
            aria-expanded={filterOpen}
            aria-controls="station-filter-options"
            onClick={() => setFilterOpen((open) => !open)}
          >
            <Icon name="filter" size={16} />
            <span className="station-filter-current">{showArchived ? 'Arsip' : 'Aktif'}</span>
            <Icon name="chevronDown" size={15} />
          </button>
          {filterOpen && (
            <div className="station-filter-menu" id="station-filter-options" role="group" aria-label="Filter station">
              <button
                type="button"
                className="station-filter-option"
                aria-pressed={!showArchived}
                onClick={() => {
                  setShowArchived(false)
                  setFilterOpen(false)
                }}
              >
                <span>Station aktif</span>
                <small>{stations.length}</small>
                {!showArchived && <Icon name="check" size={16} />}
              </button>
              <button
                type="button"
                className="station-filter-option"
                aria-pressed={showArchived}
                onClick={() => {
                  setShowArchived(true)
                  setFilterOpen(false)
                }}
              >
                <span>Arsip</span>
                <small>{archivedStations.length}</small>
                {showArchived && <Icon name="check" size={16} />}
              </button>
            </div>
          )}
        </div>
      </div>
      <section className="station-list">
        {visibleStations.map((station) => (
          <StationCard
            key={station.id}
            station={station}
            onEdit={() => onEdit(station)}
            onArchive={() => onArchive(station.id)}
            onRestore={() => onRestore(station.id)}
          />
        ))}
      </section>
      {visibleStations.length === 0 && (
        <p className="empty-station-list">
          {showArchived ? 'Belum ada station yang diarsipkan.' : 'Belum ada station aktif.'}
        </p>
      )}
      <button className="add-station-button" onClick={onAdd}>
        <Icon name="plus" size={17} />
        Tambahkan Station Baru
      </button>
    </main>
  )
}
