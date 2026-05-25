import { useAuth } from '../../context/AuthContext'
import { DevDashboard } from '../../components/developer/DevDashboard'
import { DevLogin } from '../../components/developer/DevLogin'

export function DeveloperPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || user?.role !== 'developer') {
    return <DevLogin onSuccess={() => {}} />
  }

  return <DevDashboard />
}
