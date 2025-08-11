import { createContext, useContext, useState, useEffect } from 'react';
import { PublicClientApplication } from '@azure/msal-browser';
import { msalConfig, loginRequest } from '../auth-config.js';

// Create the Auth Context
const AuthContext = createContext(null);

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Helper function to extract roles from ID token
const extractRolesFromToken = (account) => {
  if (!account || !account.idTokenClaims) {
    return [];
  }

  const claims = account.idTokenClaims;
  console.log('ID Token Claims:', claims);

  // Extract roles from the token claims
  if (claims.roles && Array.isArray(claims.roles)) {
    return claims.roles.map(role => ({
      id: role,
      name: role,
      description: getRoleDescription(role)
    }));
  }

  return [];
};

// Helper function to get role descriptions
const getRoleDescription = (role) => {
  const roleDescriptions = {
    'Editor': 'Can create, edit, and delete content',
    'Viewer': 'Can view content only'
  };
  return roleDescriptions[role] || '';
};

// Create MSAL instance
const msalInstance = new PublicClientApplication(msalConfig);

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [userRoles, setUserRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMsalInitialized, setIsMsalInitialized] = useState(false);

  // Initialize MSAL and auth state when component mounts
  useEffect(() => {
    initializeMsalAndAuth();
  }, []);

  const initializeMsalAndAuth = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Initialize MSAL first
      await msalInstance.initialize();
      setIsMsalInitialized(true);

      // Check if user is already logged in
      const accounts = msalInstance.getAllAccounts();

      if (accounts.length > 0) {
        // User is already logged in
        msalInstance.setActiveAccount(accounts[0]);
        const account = accounts[0];
        setUser(account);
        setIsAuthenticated(true);

        // Extract roles from the account
        const roles = extractRolesFromToken(account);
        setUserRoles(roles);
        console.log('Extracted roles:', roles);
      }
    } catch (error) {
      console.error('MSAL initialization error:', error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (usePopup = true) => {
    if (!isMsalInitialized) {
      throw new Error('MSAL is not initialized yet');
    }

    try {
      setError(null);
      let loginResponse;

      if (usePopup) {
        loginResponse = await msalInstance.loginPopup(loginRequest);
      } else {
        await msalInstance.loginRedirect(loginRequest);
        return; // Redirect will reload the page
      }

      if (loginResponse && loginResponse.account) {
        msalInstance.setActiveAccount(loginResponse.account);
        setUser(loginResponse.account);
        setIsAuthenticated(true);

        // Extract roles from the login response
        const roles = extractRolesFromToken(loginResponse.account);
        setUserRoles(roles);
        console.log('Login - Extracted roles:', roles);

        return loginResponse;
      }
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message);
      throw error;
    }
  };

  const logout = async (usePopup = true) => {
    if (!isMsalInitialized) {
      throw new Error('MSAL is not initialized yet');
    }

    try {
      setError(null);

      if (usePopup) {
        await msalInstance.logoutPopup({
          postLogoutRedirectUri: msalConfig.auth.postLogoutRedirectUri
        });
      } else {
        await msalInstance.logoutRedirect({
          postLogoutRedirectUri: msalConfig.auth.postLogoutRedirectUri
        });
        return; // Redirect will reload the page
      }

      // Clear state after successful logout
      setUser(null);
      setUserRoles([]);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
      setError(error.message);
      throw error;
    }
  };

  const getAccessToken = async (scopes = loginRequest.scopes) => {
    if (!isMsalInitialized) {
      throw new Error('MSAL is not initialized yet');
    }

    try {
      const account = msalInstance.getActiveAccount();
      if (!account) {
        throw new Error('No active account found');
      }

      const tokenRequest = {
        scopes: scopes,
        account: account
      };

      const response = await msalInstance.acquireTokenSilent(tokenRequest);
      return response.accessToken;
    } catch (error) {
      console.error('Token acquisition error:', error);

      // If silent token acquisition fails, try interactive method
      try {
        const tokenRequest = {
          scopes: scopes,
          account: user
        };
        const response = await msalInstance.acquireTokenPopup(tokenRequest);
        return response.accessToken;
      } catch (interactiveError) {
        console.error('Interactive token acquisition error:', interactiveError);
        throw interactiveError;
      }
    }
  };

  const clearError = () => {
    setError(null);
  };

  // The value that will be provided to consuming components
  const value = {
    // State
    isAuthenticated,
    user,
    userRoles,
    isLoading,
    error,
    isMsalInitialized,

    // Methods
    login,
    logout,
    getAccessToken,
    clearError,

    // MSAL instance (for advanced usage)
    msalInstance
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Helper hooks for common use cases
export const useIsAuthenticated = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated;
};

export const useUser = () => {
  const { user } = useAuth();
  return user;
};

export const useUserRoles = () => {
  const { userRoles } = useAuth();
  return userRoles;
};

export const useAuthError = () => {
  const { error, clearError } = useAuth();
  return { error, clearError };
};
