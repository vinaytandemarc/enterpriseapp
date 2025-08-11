import { Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const AuthLayout = () => {
  const { user } = useAuth() || {}
  return (
    <div className="min-h-screen bg-white">
      {/* could use user here if needed */}
      <Outlet />
    </div>
  )
}

export default AuthLayout
