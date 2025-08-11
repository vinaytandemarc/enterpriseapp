import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { loginSuccess } from '../store/slices/authSlice'
import authService from '../services/authService'

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  useEffect(() => {
    // Check if user is logged in from localStorage on app load
    if (!isAuthenticated && authService.isAuthenticated()) {
      const savedUser = authService.getCurrentUser()
      if (savedUser) {
        dispatch(loginSuccess(savedUser))
      }
    }
  }, [dispatch, isAuthenticated])

  // Show loading or check authentication
  if (!isAuthenticated && !authService.isAuthenticated()) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute 