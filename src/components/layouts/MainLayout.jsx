import { Outlet } from 'react-router-dom'
import Navigation from '../features/Navigation/Navigation'
import { useAuth } from '../hooks/useAuth'

const MainLayout = () => {
  const { user, userRoles, logout } = useAuth() || {}
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="max-w-full mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Example: roles and logout available */}
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
