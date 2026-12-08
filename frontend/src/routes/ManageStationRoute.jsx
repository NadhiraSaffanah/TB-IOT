import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStations } from '../context/useStations.js'
import ManageStationsPage from '../pages/ManageStationsPage.jsx'

export default function ManageStationRoute() {
  const navigate = useNavigate()
  const { stationId } = useParams()
  const { stations, addStation, updateStation } = useStations()
  const station = stationId
    ? stations.find((item) => String(item.id) === stationId)
    : null

  if (stationId && !station) return <Navigate to="/stations" replace />

  function saveStation(value) {
    if (station) updateStation(value)
    else addStation(value)
    navigate('/stations')
  }

  return (
    <ManageStationsPage
      key={stationId ?? 'new'}
      station={station}
      onCancel={() => navigate('/stations')}
      onSave={saveStation}
    />
  )
}
