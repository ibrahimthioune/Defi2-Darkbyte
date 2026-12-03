import { useAuth } from './AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const p = user?.profile

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-3xl font-black">👤 {user?.username}</h1>
      <p className="text-slate-400">{user?.email}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Niveau" value={p?.level ?? 1} />
        <Stat label="Score total" value={p?.total_score ?? 0} />
        <Stat label="Meilleur score" value={p?.best_score ?? 0} />
        <Stat label="Parties" value={p?.games_played ?? 0} />
      </div>

      {p && (
        <div className="rounded-lg bg-slate-800 p-3 text-sm">
          <div className="flex justify-between">
            <span>XP vers niveau {(p.level ?? 1) + 1}</span>
            <span>{p.xp_to_next_level}</span>
          </div>
          <div className="h-2 bg-slate-700 rounded mt-1">
            <div className="h-2 bg-amber-400 rounded" style={{ width: `${progressPct(p)}%` }} />
          </div>
        </div>
      )}
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-800 p-3 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  )
}

function progressPct(p) {
  const next = p.next_level_xp || 1
  const cur = next - (p.xp_to_next_level || 0)
  return Math.max(0, Math.min(100, Math.round((cur / next) * 100)))
}
