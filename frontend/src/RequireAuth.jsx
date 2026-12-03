import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const loc = useLocation()
  if (loading) return <div className="p-6">Chargement…</div>
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: loc }} />
  return children
}
