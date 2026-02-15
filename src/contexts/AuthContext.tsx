import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { User } from '../shared/types'
import { getStoredUser, setStoredUser, loginAuth, registerAuth } from '../shared/auth'

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => User | null
  register: (name: string, email: string, password: string) => boolean
  logout: () => void
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getStoredUser())

  const login = useCallback((email: string, password: string): User | null => {
    const u = loginAuth(email, password)
    if (u) {
      setUser(u)
      setStoredUser(u)
      return u
    }
    return null
  }, [])

  const register = useCallback((name: string, email: string, password: string) => {
    const u = registerAuth(name, email, password)
    if (u) {
      setUser(u)
      setStoredUser(u)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setStoredUser(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login,
      register,
      logout,
      isAdmin: user?.role === 'admin',
    }),
    [user, login, register, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook shared with components; separate from provider for fast-refresh
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
