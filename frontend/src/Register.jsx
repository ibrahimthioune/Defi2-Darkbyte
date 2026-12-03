import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

const EMPTY = { username: '', email: '', first_name: '', last_name: '', password: '', password2: '' }

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [err, setErr] = useState(null)
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setErr(null); setBusy(true)
    try {
      await register(form)
      nav('/')
    } catch (e) {
      // DRF renvoie {champ: [messages]}
      setErr(e.response?.data || { detail: 'Inscription impossible.' })
    } finally { setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-16 space-y-3 p-6">
      <h1 className="text-2xl font-bold">Inscription</h1>

      <input className="w-full p-2 rounded bg-slate-800 border border-slate-700" placeholder="Pseudo" autoComplete="username"
        value={form.username} onChange={set('username')} />
      <input className="w-full p-2 rounded bg-slate-800 border border-slate-700" type="email" placeholder="Email" autoComplete="email"
        value={form.email} onChange={set('email')} />
      <input className="w-full p-2 rounded bg-slate-800 border border-slate-700" placeholder="Prénom"
        value={form.first_name} onChange={set('first_name')} />
      <input className="w-full p-2 rounded bg-slate-800 border border-slate-700" placeholder="Nom"
        value={form.last_name} onChange={set('last_name')} />
      <input className="w-full p-2 rounded bg-slate-800 border border-slate-700" type="password" placeholder="Mot de passe (8+)" autoComplete="new-password"
        value={form.password} onChange={set('password')} />
      <input className="w-full p-2 rounded bg-slate-800 border border-slate-700" type="password" placeholder="Confirmer le mot de passe" autoComplete="new-password"
        value={form.password2} onChange={set('password2')} />

      {err && <pre className="text-rose-400 text-xs whitespace-pre-wrap">{JSON.stringify(err, null, 2)}</pre>}

      <button disabled={busy} className="w-full p-2 rounded bg-green-600 font-bold disabled:opacity-50">
        {busy ? 'Inscription…' : "S'inscrire"}
      </button>
      <p className="text-sm text-slate-400">
        Déjà un compte ? <Link className="text-blue-400 underline" to="/login">Se connecter</Link>
      </p>
    </form>
  )
}
