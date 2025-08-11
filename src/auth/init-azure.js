// MSAL initialization based on your auth-config.js
// Exposes window.msalInstance and window.azureAuth.signIn() so the Login with Azure AD button works.

import { PublicClientApplication } from '@azure/msal-browser'
import { msalConfig, loginRequest as rawLoginRequest } from './auth-config.js'

// Expose a readiness promise so UI can delay initial render until MSAL finishes redirect handling
if (!window.__msalReadyPromise) {
  window.__msalReadyPromise = new Promise((resolve) => {
    window.__msalReadyResolve = resolve
  })
}

(async () => {
  try {
    if (!msalConfig) return
    if (window.msalInstance) return

    const msalInstance = new PublicClientApplication(msalConfig)

    // MSAL v4 requires explicit initialize
    await msalInstance.initialize()

    // Handle redirect responses and set an active account
    try {
      const response = await msalInstance.handleRedirectPromise()
      if (response?.account) {
        msalInstance.setActiveAccount(response.account)
        const claims = response?.idTokenClaims || response.account?.idTokenClaims || {}
        const role = (Array.isArray(claims.roles) && claims.roles[0]) || claims.role || claims['jobTitle']
        const user = {
          id: response.account.localAccountId || response.account.homeAccountId || Date.now(),
          email: response.account.username || claims.preferred_username,
          name: response.account.name || claims.name || 'User',
          role: role || 'User',
          roles: Array.isArray(claims.roles) ? claims.roles : role ? [role] : [],
        }
        // Persist so the app can pick up session after redirect
        try {
          localStorage.setItem('user', JSON.stringify(user))
          localStorage.setItem('token', response.idToken || 'azure-token')
          localStorage.setItem('authProvider', 'azure')
        } catch {}
      } else {
        const accounts = msalInstance.getAllAccounts()
        if (accounts.length > 0) msalInstance.setActiveAccount(accounts[0])
      }
    } catch {}

    const baseLoginRequest = rawLoginRequest && Array.isArray(rawLoginRequest.scopes) && rawLoginRequest.scopes.length
      ? rawLoginRequest
      : { scopes: ['openid', 'profile', 'email'] }

    window.msalInstance = msalInstance

    window.azureAuth = {
      async signIn() {
        // Ensure initialized before any interactive call
        try { await msalInstance.initialize() } catch {}
        // Trigger redirect sign-in; control will return after navigation back
        await msalInstance.loginRedirect({
          ...baseLoginRequest,
          prompt: 'select_account',
        })
        return { success: true }
      },
      async signOut() {
        try { await msalInstance.initialize() } catch {}
        const account = msalInstance.getActiveAccount() || (msalInstance.getAllAccounts?.()[0])
        try {
          await msalInstance.logoutPopup({
            account,
            postLogoutRedirectUri: msalConfig?.auth?.postLogoutRedirectUri || window.location.origin,
          })
        } catch {}
        return { success: true }
      },
    }
    try { window.__msalReadyResolve && window.__msalReadyResolve() } catch {}
  } catch {
    // Silent fail – the app can still use normal login
    try { window.__msalReadyResolve && window.__msalReadyResolve() } catch {}
  }
})()


