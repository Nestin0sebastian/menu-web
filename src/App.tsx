import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ProtectedRoute } from './components/common/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { MenuProvider } from './context/MenuContext'
import { LandingPage } from './pages/LandingPage'

const UserMenuPage = lazy(() =>
  import('./pages/user/UserMenuPage').then((m) => ({ default: m.UserMenuPage })),
)
const OwnerPage = lazy(() =>
  import('./pages/owner/OwnerPage').then((m) => ({ default: m.OwnerPage })),
)
const DeveloperPage = lazy(() =>
  import('./pages/developer/DeveloperPage').then((m) => ({ default: m.DeveloperPage })),
)

function PageLoader() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-warm-black">
      <div className="h-10 w-10 animate-spin rounded-full border border-gold/20 border-t-gold/70" />
    </div>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<UserMenuPage />} />
          <Route path="/owner" element={<OwnerPage />} />
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute roles={['owner']} redirectTo="/owner">
                <OwnerPage />
              </ProtectedRoute>
            }
          />
          <Route path="/developer" element={<DeveloperPage />} />
          <Route
            path="/developer/dashboard"
            element={
              <ProtectedRoute roles={['developer']} redirectTo="/developer">
                <DeveloperPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <MenuProvider>
          <AppRoutes />
        </MenuProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
