import { createBrowserRouter, Navigate } from 'react-router-dom'
import BasicLayout from '@/layouts/BasicLayout'
import Dashboard from '@/pages/Dashboard'
import ComponentDemo from '@/pages/ComponentDemo'
import { appConfig } from '@/config/app.config'

const routes = [
  {
    path: '/',
    element: <BasicLayout />,
    children: [
      { index: true, element: <Navigate to={appConfig.defaultRoute} replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'components', element: <ComponentDemo /> },
      { path: '*', element: <Navigate to={appConfig.defaultRoute} replace /> },
    ],
  },
]

export const router = createBrowserRouter(routes)