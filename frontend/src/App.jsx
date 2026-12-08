import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './components/layout/MainLayout.jsx'
import LoginRoute from './routes/LoginRoute.jsx'
import ManageStationRoute from './routes/ManageStationRoute.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import StationListRoute from './routes/StationListRoute.jsx'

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
