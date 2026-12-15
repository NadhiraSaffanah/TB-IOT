import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './components/layout/MainLayout.jsx'
import LoginRoute from './routes/LoginRoute.jsx'
import ManageStationRoute from './routes/ManageStationRoute.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import StationListRoute from './routes/StationListRoute.jsx'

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
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route index element={<Navigate to="/stations" replace />} />
          <Route path="stations" element={<StationListRoute />} />
          <Route path="stations/new" element={<ManageStationRoute />} />
          <Route path="stations/:stationId/edit" element={<ManageStationRoute />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
