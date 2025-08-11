import { useSelector } from 'react-redux'

const DashboardPage = () => {
  const { user } = useSelector((state) => state.auth)
  const role = user?.role || (Array.isArray(user?.roles) ? user.roles[0] : undefined)

  const stats = [
    { name: 'Total Rosters', value: '12', change: '+2.1%', changeType: 'positive' },
    { name: 'Active Templates', value: '8', change: '+1.5%', changeType: 'positive' },
    { name: 'Pending Reviews', value: '4', change: '-0.5%', changeType: 'negative' },
    { name: 'Completed Tasks', value: '47', change: '+12.3%', changeType: 'positive' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name || 'User'}!
        </h1>
        {role && (
          <div className="mt-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {role}
            </span>
          </div>
        )}
        <p className="mt-2 text-gray-600">
          Here's what's happening with your enterprise dashboard today.
        </p>
      </div>  
      
    </div>
  )
}

export default DashboardPage 