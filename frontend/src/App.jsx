import { useState } from 'react'
import './App.css'
import ConfirmationDialog from './components/ConfirmationDialog.jsx'
import Header from './components/Header.jsx'
import NotificationPopover from './components/NotificationPopover.jsx'
import { initialStations } from './data/stations.js'
import LoginPage from './pages/LoginPage.jsx'
import ManageStationsPage from './pages/ManageStationsPage.jsx'
import StationListPage from './pages/StationListPage.jsx'

const initialNotifications = [
  {
    id: 1,
    station: 'Station 2',
    message: 'Nilai TDS > 300 mg/L',
    createdAt: '30 Nov 2026, 18.00',
    resolved: false,
  },
]

function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [page, setPage] = useState('stations')
  const [stations, setStations] = useState(initialStations)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [editingStation, setEditingStation] = useState(null)
  const [stationToArchive, setStationToArchive] = useState(null)

  function showStationList() {
    setPage('stations')
    setEditingStation(null)
    setNotificationsOpen(false)
  }

  function addStation() {
    setEditingStation(null)
    setPage('manage')
  }

  function editStation(station) {
    setEditingStation(station)
    setPage('manage')
  }

  function saveStation(station) {
    setStations((current) => editingStation
      ? current.map((item) => item.id === editingStation.id ? station : item)
      : [...current, station])
    showStationList()
  }

  function archiveStation(stationId) {
    const station = stations.find((item) => item.id === stationId)
    if (station) setStationToArchive(station)
  }

  function confirmArchiveStation() {
    if (!stationToArchive) return

    setStations((current) => current.map((item) => item.id === stationToArchive.id
      ? { ...item, archivedAt: new Date().toISOString() }
      : item))
    setStationToArchive(null)
  }

  function restoreStation(stationId) {
    setStations((current) => current.map((item) => item.id === stationId
      ? { ...item, archivedAt: null }
      : item))
  }

  function resolveNotification(notificationId) {
    setNotifications((current) => current.map((notification) => notification.id === notificationId
      ? { ...notification, resolved: true }
      : notification))
  }

  const activeStations = stations.filter((station) => !station.archivedAt)
  const archivedStations = stations.filter((station) => station.archivedAt)

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />
  }

  const isManaging = page === 'manage'

  return (
    <div className="app-shell">
      <Header
        title={isManaging ? 'Tambah Water Refill Station' : 'Smart Water Quality UNPAR'}
        subtitle={isManaging ? '' : 'Sistem pemantauan kualitas air water refill station'}
        onNotifications={() => setNotificationsOpen((open) => !open)}
        hasUnresolvedNotifications={notifications.some((notification) => !notification.resolved)}
      />
      {isManaging ? (
        <ManageStationsPage
          station={editingStation}
          onCancel={showStationList}
          onSave={saveStation}
        />
      ) : (
        <StationListPage
          stations={activeStations}
          archivedStations={archivedStations}
          onAdd={addStation}
          onEdit={editStation}
          onArchive={archiveStation}
          onRestore={restoreStation}
        />
      )}
      {notificationsOpen && (
        <NotificationPopover
          notifications={notifications}
          onResolve={resolveNotification}
          onClose={() => setNotificationsOpen(false)}
        />
      )}
      {stationToArchive && (
        <ConfirmationDialog
          stationName={stationToArchive.name}
          onCancel={() => setStationToArchive(null)}
          onConfirm={confirmArchiveStation}
        />
      )}
    </div>
  )
}

export default App
