import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setBusy(true)
    try {
      await login(form.username, form.password)
      nav('/')
    } catch {
      setErr('Identifiants invalides.')
    } finally { setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-16 space-y-3 p-6">
      <h1 className="text-2xl font-bold">Connexion</h1>
      <input
        className="w-full p-2 rounded bg-slate-800 border border-slate-700"
        placeholder="Pseudo"
        autoComplete="username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <input
        className="w-full p-2 rounded bg-slate-800 border border-slate-700"
        type="password"
        placeholder="Mot de passe"
        autoComplete="current-password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      {err && <p className="text-rose-400 text-sm">{err}</p>}
      <button disabled={busy} className="w-full p-2 rounded bg-blue-600 font-bold disabled:opacity-50">
        {busy ? 'Connexion…' : 'Se connecter'}
      </button>
      <p className="text-sm text-slate-400">
        Pas de compte ? <Link className="text-blue-400 underline" to="/register">S'inscrire</Link>
      </p>
    </form>
  )
}
