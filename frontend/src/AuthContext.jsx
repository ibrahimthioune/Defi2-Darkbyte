import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import api, { tokens, register as apiRegister, login as apiLogin, logout as apiLogout, getMe } from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)   // null = déconnecté
  const [loading, setLoading] = useState(true)

  // restaurer la session au chargement
  useEffect(() => {
    if (!tokens.access) { setLoading(false); return }
    getMe()
      .then(({ data }) => setUser(data))
      .catch(() => tokens.clear())
      .finally(() => setLoading(false))
  }, [])

  const applyTokens = async (data) => {
    tokens.set(data.access, data.refresh)
    const { data: me } = await getMe()
    setUser(me)
    return me
  }

  const login = useCallback(async (username, password) => {
    const { data } = await apiLogin(username, password)
    return applyTokens(data)
  }, [])

  const register = useCallback(async (payload) => {
    const { data } = await apiRegister(payload)
    return applyTokens(data)
  }, [])

  const logout = useCallback(async () => {
    try { await apiLogout(tokens.refresh) } catch { /* ignore */ }
    tokens.clear()
    setUser(null)
  }, [])

  const refreshUser = useCallback(() => getMe().then(({ data }) => setUser(data)), [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
