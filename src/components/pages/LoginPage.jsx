import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginStart, loginSuccess, loginFailure } from '../store/slices/authSlice'
import authService from '../services/authService'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useAuth } from '../hooks/useAuth'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formErrors, setFormErrors] = useState({})

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  const auth = useAuth()

  // If already authenticated (e.g., returned from Azure redirect), go to dashboard
  useEffect(() => {
    const saved = authService.getCurrentUser()
    if (saved) {
      // hydrate redux once
      if (!loading) dispatch(loginSuccess(saved))
      navigate('/dashboard', { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const validateForm = () => {
    const errors = {}
    
    if (!email) {
      errors.email = 'Email is required'
    } else if (!email.includes('@')) {
      errors.email = 'Please enter a valid email'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    try {
      dispatch(loginStart())
      // Use backend-ready login that provides roles similar to Azure AD
      const result = await authService.loginWithBackend(email, password)
      
      if (result.success) {
        dispatch(loginSuccess(result.user))
        auth?.loginWithEmail && (await auth.loginWithEmail(email, password))
        navigate('/dashboard') // Redirect to dashboard after login
      }
    } catch (error) {
      dispatch(loginFailure(error.message))
    }
  }

  const handleAzureLogin = async () => {
    try {
      dispatch(loginStart())
      const result = await authService.loginWithAzure()
      if (result.success) {
        dispatch(loginSuccess(result.user))
        auth?.loginWithAzure && (await auth.loginWithAzure())
        navigate('/dashboard')
      }
    } catch (error) {
      dispatch(loginFailure(error.message))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to Enterprise
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Click the below button to login using AzureAD
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1 w-full"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {formErrors.email && (
                <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="mt-1 w-full"
                placeholder="Enter your password (optional)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div> */}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="space-y-4">
            {/* <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button> */}

            {/* <div className="flex items-center">
              <div className="flex-grow h-px bg-gray-200" />
              <span className="px-3 text-xs uppercase tracking-wide text-gray-500">OR</span>
              <div className="flex-grow h-px bg-gray-200" />
            </div> */}

            <Button
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={loading}
              onClick={handleAzureLogin}
            >
              Login with Azure AD
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage 