import { LogLevel } from '@azure/msal-browser';

// Demo Azure AD B2C Configuration for StackBlitz testing
export const msalConfig = {
  auth: {
    clientId: '64f36d36-ad30-4219-9232-834ffae56983', // Replace with your Application (client) ID from Azure portal
    authority:
      'https://login.microsoftonline.com/rupaiiitnoutlook.onmicrosoft.com', // Replace YOUR_TENANT_NAME
    knownAuthorities: ['YOUR_TENANT_NAME.b2clogin.com'], // Replace YOUR_TENANT_NAME
    redirectUri: 'http://localhost:5173', // Must match the redirect URI configured in Azure portal
    postLogoutRedirectUri: '/', // Where to go after logout
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) {
          return;
        }
        switch (level) {
          case LogLevel.Error:
            console.error(message);
            return;
          case LogLevel.Info:
            console.info(message);
            return;
          case LogLevel.Verbose:
            console.debug(message);
            return;
          case LogLevel.Warning:
            console.warn(message);
            return;
          default:
            return;
        }
      },
    },
  },
};

// Simple login request configuration
export const loginRequest = {
  scopes: [],
};
