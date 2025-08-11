import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import authService from '../services/authService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = authService.getCurrentUser()
    if (saved) setUser(saved)
    setLoading(false)
  }, [])

  const loginWithEmail = async (email, password) => {
    setLoading(true)
    try {
      const res = await authService.login(email, password)
      if (res.success) setUser(res.user)
      return res
    } finally {
      setLoading(false)
    }
  }

  const loginWithAzure = async () => {
    setLoading(true)
    try {
      const res = await authService.loginWithAzure()
      if (res.success) setUser(res.user)
      return res
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  const userRoles = useMemo(() => {
    if (!user) return []
    if (Array.isArray(user.roles)) return user.roles
    if (user.role) return [user.role]
    return []
  }, [user])

  const value = {
    user,
    userRoles,
    loading,
    isAuthenticated: !!user,
    loginWithEmail,
    loginWithAzure,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)


