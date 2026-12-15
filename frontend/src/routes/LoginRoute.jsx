import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import LoginPage from '../pages/LoginPage.jsx'

export default function LoginRoute() {
  const navigate = useNavigate()
  const { isAuthenticated, login } = useAuth()

  if (isAuthenticated) return <Navigate to="/stations" replace />

  function handleLogin() {
    login()
    navigate('/stations', { replace: true })
  }

  return <LoginPage onLogin={handleLogin} />
}
