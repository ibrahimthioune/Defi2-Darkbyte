import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './AuthContext'
import Login from './Login'
import Register from './Register'
import Profile from './Profile'
import RequireAuth from './RequireAuth'

function Home() {
  const { user, logout } = useAuth()
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-black">🧱 Casse-site</h1>
      <p>Connecté en tant que <b>{user?.username}</b> — niveau {user?.profile?.level ?? 1}, score {user?.profile?.total_score ?? 0}.</p>
      <div className="flex gap-3">
        <Link className="underline text-blue-400" to="/profile">Mon profil</Link>
        <button className="underline text-rose-400" onClick={logout}>Déconnexion</button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<RequireAuth><Home /></RequireAuth>} />
      <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
