import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate, useLocation, useParams } from 'react-router-dom'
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

// Komponen pembungkus khusus untuk rute Edit agar bisa mengambil parameter :id dari URL
function EditStationWrapper({ stations, onCancel, onSave }) {
  const { id } = useParams()
  const stationToEdit = stations.find((item) => String(item.id) === id)

  // Jika ID tidak ditemukan di data, kembalikan ke daftar station
  if (!stationToEdit) {
    return <Navigate to="/stations" replace />
  }

  return (
    <ManageStationsPage
      station={stationToEdit}
      onCancel={onCancel}
      onSave={onSave}
    />
  )
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [stations, setStations] = useState(initialStations)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [stationToArchive, setStationToArchive] = useState(null)

  const navigate = useNavigate()
  const location = useLocation()

  function handleLogin() {
    setLoggedIn(true)
    navigate('/stations')
  }

  function showStationList() {
    setNotificationsOpen(false)
    navigate('/stations')
  }

  function addStation() {
    navigate('/stations/add')
  }

  function editStation(station) {
    navigate(`/stations/edit/${station.id}`)
  }

  function saveStation(station) {
    setStations((current) => {
      const exists = current.some((item) => item.id === station.id)
      return exists
        ? current.map((item) => (item.id === station.id ? station : item))
        : [...current, station]
    })
    showStationList()
  }

  function archiveStation(stationId) {
    const station = stations.find((item) => item.id === stationId)
    if (station) setStationToArchive(station)
  }

  function confirmArchiveStation() {
    if (!stationToArchive) return

    setStations((current) =>
      current.map((item) =>
        item.id === stationToArchive.id
          ? { ...item, archivedAt: new Date().toISOString() }
          : item
      )
    )
    setStationToArchive(null)
  }

  function restoreStation(stationId) {
    setStations((current) =>
      current.map((item) =>
        item.id === stationId ? { ...item, archivedAt: null } : item
      )
    )
  }

  function resolveNotification(notificationId) {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId
          ? { ...notification, resolved: true }
          : notification
      )
    )
  }

  const activeStations = stations.filter((station) => !station.archivedAt)
  const archivedStations = stations.filter((station) => station.archivedAt)

  // Jika belum login, arahkan semua akses ke /login
  if (!loggedIn) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  // Cek path aktif untuk menyesuaikan judul Header
  const isAdding = location.pathname === '/stations/add'
  const isEditing = location.pathname.startsWith('/stations/edit/')

  let headerTitle = 'Smart Water Quality UNPAR'
  let headerSubtitle = 'Sistem pemantauan kualitas air water refill station'

  if (isAdding) {
    headerTitle = 'Tambah Water Refill Station'
    headerSubtitle = ''
  } else if (isEditing) {
    headerTitle = 'Edit Water Refill Station'
    headerSubtitle = ''
  }

  return (
    <div className="app-shell">
      <Header
        title={headerTitle}
        subtitle={headerSubtitle}
        onNotifications={() => setNotificationsOpen((open) => !open)}
        hasUnresolvedNotifications={notifications.some(
          (notification) => !notification.resolved
        )}
      />

      <Routes>
        {/* Redirect root path "/" ke "/stations" */}
        <Route path="/" element={<Navigate to="/stations" replace />} />

        {/* Halaman Daftar Station */}
        <Route
          path="/stations"
          element={
            <StationListPage
              stations={activeStations}
              archivedStations={archivedStations}
              onAdd={addStation}
              onEdit={editStation}
              onArchive={archiveStation}
              onRestore={restoreStation}
            />
          }
        />

        {/* Halaman Tambah Station */}
        <Route
          path="/stations/add"
          element={
            <ManageStationsPage
              station={null}
              onCancel={showStationList}
              onSave={saveStation}
            />
          }
        />

        {/* Halaman Edit Station dengan parameter ID */}
        <Route
          path="/stations/edit/:id"
          element={
            <EditStationWrapper
              stations={stations}
              onCancel={showStationList}
              onSave={saveStation}
            />
          }
        />

        {/* Fallback jika user membuka URL yang tidak ada */}
        <Route path="*" element={<Navigate to="/stations" replace />} />
      </Routes>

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
