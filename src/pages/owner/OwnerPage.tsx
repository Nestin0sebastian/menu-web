import { useAuth } from '../../context/AuthContext'
import { OwnerDashboard } from '../../components/owner/OwnerDashboard'
import { OwnerLogin } from '../../components/owner/OwnerLogin'
import { OwnerSupportWidget } from '../../components/owner/OwnerSupportWidget'

export function OwnerPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || user?.role !== 'owner') {
    return (
      <>
        <OwnerLogin onSuccess={() => {}} />
        <OwnerSupportWidget />
      </>
    )
  }

  return (
    <>
      <OwnerDashboard />
      <OwnerSupportWidget />
    </>
  )
}
