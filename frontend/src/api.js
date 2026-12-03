// Tout le code React est dans frontend/. Ce module parle à Django (DRF + JWT).
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
})

const ACCESS = 'cs_access'
const REFRESH = 'cs_refresh'

export const tokens = {
  get access() { return localStorage.getItem(ACCESS) },
  get refresh() { return localStorage.getItem(REFRESH) },
  set(access, refresh) {
    localStorage.setItem(ACCESS, access)
    if (refresh) localStorage.setItem(REFRESH, refresh)
  },
  clear() {
    localStorage.removeItem(ACCESS)
    localStorage.removeItem(REFRESH)
  },
}

// --- Authorization: Bearer <access> ---
api.interceptors.request.use((cfg) => {
  if (tokens.access) cfg.headers.Authorization = `Bearer ${tokens.access}`
  return cfg
})

// --- refresh automatique sur 401 ---
let refreshing = null
api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const orig = err.config
    if (
      err.response?.status === 401 &&
      !orig._retry &&
      tokens.refresh &&
      !orig.url.includes('/token/') &&
      !orig.url.includes('/login/')
    ) {
      orig._retry = true
      try {
        refreshing = refreshing || api.post('/api/auth/token/refresh/', { refresh: tokens.refresh })
        const { data } = await refreshing
        refreshing = null
        tokens.set(data.access, data.refresh)   // ROTATE_REFRESH_TOKENS
        orig.headers.Authorization = `Bearer ${data.access}`
        return api(orig)
      } catch (e) {
        refreshing = null
        tokens.clear()
        return Promise.reject(e)
      }
    }
    return Promise.reject(err)
  }
)

// --- auth ---
export const register = (payload) => api.post('/api/auth/register/', payload)
export const login = (username, password) => api.post('/api/auth/login/', { username, password })
export const logout = (refresh) => api.post('/api/auth/logout/', { refresh })
export const getMe = () => api.get('/api/auth/me/')

export default api
