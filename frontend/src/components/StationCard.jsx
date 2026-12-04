import Icon from './Icon.jsx'

export default function StationCard({ station, onEdit, onArchive, onRestore }) {
  const statusClass = station.status === 'Memenuhi'
    ? 'safe'
    : station.status === 'Tidak Memenuhi'
      ? 'warning'
      : 'pending'
  const decimal = (value) => value == null ? '—' : Number(value).toLocaleString('id-ID', { maximumFractionDigits: 1 })
  const archived = Boolean(station.archivedAt)

  return (
    <article className="station-card">
      <div className="station-card-top">
        <div>
          <h2>{station.name}</h2>
          <p className="station-location">{station.location}</p>
        </div>
        <div className="station-badges">
          {archived && <span className="archive-badge">Diarsipkan</span>}
          <span className={`status-badge ${statusClass}`}>{station.status}</span>
        </div>
      </div>
      <div className="station-values">
        <div><span>Suhu</span><strong>{decimal(station.temperature)}</strong></div>
        <div><span>pH</span><strong>{decimal(station.ph)}</strong></div>
        <div><span>TDS</span><strong>{station.tds ?? '—'}<small>{station.tds == null ? '' : ' ppm'}</small></strong></div>
        <div><span>Kekeruhan</span><strong>{decimal(station.turbidity)}<small>{station.turbidity == null ? '' : ' NTU'}</small></strong></div>
      </div>
      <div className="station-card-footer">
        <span>Pengukuran terakhir : {station.measuredAt}</span>
        <div className="station-actions">
          {archived ? (
            <button type="button" onClick={onRestore} aria-label={`Pulihkan ${station.name}`}>
              <Icon name="restore" size={15} />
            </button>
          ) : (
            <>
              <button type="button" onClick={onEdit} aria-label={`Edit ${station.name}`}><Icon name="edit" size={15} /></button>
              <button type="button" onClick={onArchive} aria-label={`Arsipkan ${station.name}`}>
                <Icon name="archive" size={15} />
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
