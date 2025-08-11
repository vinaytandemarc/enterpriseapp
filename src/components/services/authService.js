// Authentication service - simulates API calls
class AuthService {
  // Simulate login API call
  async login(email, password) {
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Accept any email for demo purposes
      if (email && email.includes('@')) {
        const user = {
          id: 1,
          email: email,
          name: email.split('@')[0],
          avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=3b82f6&color=fff`
        }
        
        // Store user in localStorage for persistence
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', 'demo-token-' + Date.now())
        localStorage.setItem('authProvider', 'mock')
        
        return { success: true, user }
      } else {
        throw new Error('Please enter a valid email address')
      }
    } catch (error) {
      throw new Error(error.message || 'Login failed')
    }
  }

  // Backend-ready credential login (parity with Azure AD roles)
  async loginWithBackend(email, password) {
    try {
      const { loginWithCredentials } = await import('./authBackendClient')
      const res = await loginWithCredentials({ email, password })
      if (!res.success) throw new Error(res.error || 'Login failed')

      const { user, token } = res
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('token', token)
      localStorage.setItem('authProvider', 'backend')
      return { success: true, user }
    } catch (error) {
      throw new Error(error.message || 'Login failed')
    }
  }

  // Azure AD login using global msalInstance (expected to be configured in your auth setup)
  async loginWithAzure() {
    try {
      // Prefer a globally provided msal instance from your configured auth folder
      const msal = window.msalInstance || window.msal;
      const azureAuth = window.azureAuth; // optional custom wrapper

      if (azureAuth && typeof azureAuth.signIn === 'function') {
        const res = await azureAuth.signIn();
        // Expect res.user to be provided by your wrapper
        if (res?.user) {
          const user = {
            id: res.user.id || res.user.localAccountId || Date.now(),
            email: res.user.email || res.user.username || res.user.preferred_username,
            name: res.user.name || res.user.displayName || 'User',
            role: res.user.role || (Array.isArray(res.user.roles) ? res.user.roles[0] : undefined),
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(res.user.name || 'User')}&background=3b82f6&color=fff`
          }
          localStorage.setItem('user', JSON.stringify(user))
          localStorage.setItem('token', res.token || 'azure-token-' + Date.now())
          localStorage.setItem('authProvider', 'azure')
          return { success: true, user }
        }
      }

      if (!msal) {
        throw new Error('Azure AD is not initialized. Expose msalInstance or azureAuth.signIn globally from your auth setup.')
      }

      // Default login with popup
      const loginResult = await msal.loginPopup?.({
        scopes: ['openid', 'profile', 'email'],
      })

      const account = loginResult?.account || msal.getActiveAccount?.()
      const claims = loginResult?.idTokenClaims || account?.idTokenClaims || {}

      if (!account) {
        throw new Error('No Azure AD account found after login')
      }

      const role = (Array.isArray(claims.roles) && claims.roles[0]) || claims.role || claims['jobTitle']

      const user = {
        id: account.localAccountId || account.homeAccountId || Date.now(),
        email: account.username || claims.preferred_username,
        name: account.name || claims.name || 'User',
        role: role || 'User',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(account.name || 'User')}&background=3b82f6&color=fff`
      }

      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('token', loginResult?.idToken || 'azure-token-' + Date.now())
      localStorage.setItem('authProvider', 'azure')

      return { success: true, user }
    } catch (error) {
      throw new Error(error.message || 'Azure AD login failed')
    }
  }

  // Logout function
  logout() {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    const provider = localStorage.getItem('authProvider')
    localStorage.removeItem('authProvider')
    // Also attempt to clear Azure AD session if available so next login shows account chooser
    try {
      if (provider === 'azure' && window.azureAuth && typeof window.azureAuth.signOut === 'function') {
        window.azureAuth.signOut()
      }
    } catch {}
    return { success: true }
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    return !!(token && user)
  }

  // Get current user from localStorage
  getCurrentUser() {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  }

  // Get auth token
  getToken() {
    return localStorage.getItem('token')
  }
}

export default new AuthService() 