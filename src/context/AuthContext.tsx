import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DEMO_CREDENTIALS, INITIAL_OWNERS } from '../data/initialData'
import type { AuthUser, UserRole } from '../types'
import { KEYS, loadFromStorage, saveToStorage } from '../utils/storage'

interface AuthContextValue {
  user: AuthUser | null
  login: (email: string, password: string, role: 'owner' | 'developer') => boolean
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    loadFromStorage<AuthUser | null>(KEYS.auth, null),
  )

  const login = useCallback(
    (email: string, password: string, role: 'owner' | 'developer') => {
      if (role === 'developer') {
        const { email: devEmail, password: devPass } = DEMO_CREDENTIALS.developer
        if (email === devEmail && password === devPass) {
          const authUser: AuthUser = {
            role: 'developer',
            email,
            name: 'Master Developer',
          }
          setUser(authUser)
          saveToStorage(KEYS.auth, authUser)
          return true
        }
        return false
      }

      const owners = loadFromStorage(KEYS.owners, INITIAL_OWNERS)
      const owner = owners.find(
        (o) => o.email === email && o.password === password,
      )
      if (owner) {
        const authUser: AuthUser = {
          role: 'owner',
          email: owner.email,
          name: owner.name,
          restaurantId: owner.restaurantId,
        }
        setUser(authUser)
        saveToStorage(KEYS.auth, authUser)
        return true
      }
      return false
    },
    [],
  )

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(KEYS.auth)
  }, [])

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      isAuthenticated: !!user,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function hasRole(user: AuthUser | null, roles: UserRole[]): boolean {
  return !!user && roles.includes(user.role)
}
