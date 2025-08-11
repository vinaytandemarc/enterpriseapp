import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './components/store/store.js'
import { AuthProvider } from './components/hooks/useAuth.jsx'
import './index.css'
import App from './App.jsx'
import './auth/init-azure.js'

// Delay initial render until MSAL redirect handling completes
async function bootstrap() {
  try { await window.__msalReadyPromise } catch {}

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </Provider>
    </StrictMode>,
  )
}

bootstrap()
