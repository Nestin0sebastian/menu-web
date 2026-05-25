import { Navigate } from 'react-router-dom'
import { hasRole, useAuth } from '../../context/AuthContext'
import type { UserRole } from '../../types'

interface ProtectedRouteProps {
  children: React.ReactNode
  roles: UserRole[]
  redirectTo: string
}

export function ProtectedRoute({
  children,
  roles,
  redirectTo,
}: ProtectedRouteProps) {
  const { user } = useAuth()

  if (!hasRole(user, roles)) {
    return <Navigate to={redirectTo} replace />
  }

  return <>{children}</>
}
