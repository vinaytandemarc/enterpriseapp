import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoute from './ProtectedRoute'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import RostersPage from '../pages/RostersPage'
import ViewBatchDetailsPage from '../pages/ViewBatchDetailsPage'
import TemplatesPage from '../pages/TemplatesPage'
import SettingsPage from '../pages/SettingsPage'
import ConfigureTemplatePage from '../pages/ConfigureTemplatePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: '/login',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <LoginPage />
      }
    ]
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: <DashboardPage />
      },
      {
        path: 'rosters',
        element: <RostersPage />
      },
      {
        path: 'rosters/:batchId',
        element: <ViewBatchDetailsPage />
      },
      {
        path: 'templates',
        element: <TemplatesPage />
      },
      {
        path: 'templates/configure',
        element: <ConfigureTemplatePage />
      },
      {
        path: 'settings',
        element: <SettingsPage />
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />
  }
]) 