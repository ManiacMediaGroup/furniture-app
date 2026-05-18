import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

const API_BASE = '/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/auth.php`, {
      credentials: 'include',
    })
      .then(r => r.json())
      .then(data => {
        if (data.authenticated && data.user) {
          setUser(data.user)
        }
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  const login = async (username, password) => {
    try {
      const res = await fetch(`${API_BASE}/auth.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()
      if (data.success && data.user) {
        setUser(data.user)
        return true
      }
      return false
    } catch (e) {
      return false
    }
  }

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/auth.php`, {
        method: 'DELETE',
        credentials: 'include',
      })
    } catch (e) {
    }
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
