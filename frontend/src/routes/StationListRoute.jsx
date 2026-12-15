import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ConfirmationDialog from '../components/ConfirmationDialog.jsx'
import { useStations } from '../context/useStations.js'
import StationListPage from '../pages/StationListPage.jsx'

export default function StationListRoute() {
  const navigate = useNavigate()
  const {
    stations,
    activeStations,
    archivedStations,
    archiveStation,
    restoreStation,
  } = useStations()
  const [stationToArchive, setStationToArchive] = useState(null)

  function requestArchive(stationId) {
    const station = stations.find((item) => item.id === stationId)
    if (station) setStationToArchive(station)
  }

  function confirmArchive() {
    if (!stationToArchive) return
    archiveStation(stationToArchive.id)
    setStationToArchive(null)
  }

  return (
    <>
      <StationListPage
        stations={activeStations}
        archivedStations={archivedStations}
        onAdd={() => navigate('/stations/new')}
        onEdit={(station) => navigate(`/stations/${station.id}/edit`)}
        onArchive={requestArchive}
        onRestore={restoreStation}
      />
      {stationToArchive && (
        <ConfirmationDialog
          stationName={stationToArchive.name}
          onCancel={() => setStationToArchive(null)}
          onConfirm={confirmArchive}
        />
      )}
    </>
  )
}
