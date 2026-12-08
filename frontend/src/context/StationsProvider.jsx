import { useState } from 'react'
import { initialStations } from '../data/stations.js'
import StationsContext from './StationsContext.js'

export function StationsProvider({ children }) {
  const [stations, setStations] = useState(initialStations)

  function addStation(station) {
    setStations((current) => [...current, station])
  }

  function updateStation(station) {
    setStations((current) => current.map((item) => item.id === station.id ? station : item))
  }

  function archiveStation(stationId) {
    setStations((current) => current.map((item) => item.id === stationId
      ? { ...item, archivedAt: new Date().toISOString() }
      : item))
  }

  function restoreStation(stationId) {
    setStations((current) => current.map((item) => item.id === stationId
      ? { ...item, archivedAt: null }
      : item))
  }

  const activeStations = stations.filter((station) => !station.archivedAt)
  const archivedStations = stations.filter((station) => station.archivedAt)

  return (
    <StationsContext.Provider
      value={{
        stations,
        activeStations,
        archivedStations,
        addStation,
        updateStation,
        archiveStation,
        restoreStation,
      }}
    >
      {children}
    </StationsContext.Provider>
  )
}
