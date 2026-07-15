import { createBrowserRouter, Navigate } from 'react-router-dom'
import BasicLayout from '@/layouts/BasicLayout'
import Dashboard from '@/pages/Dashboard'
import ComponentDemo from '@/pages/ComponentDemo'
import UserManage from '@/pages/System/User'
import RoleManage from '@/pages/System/Role'
import MenuManage from '@/pages/System/Menu'
import OnlineMonitor from '@/pages/Monitor/Online'
import ServerMonitor from '@/pages/Monitor/Server'
import { appConfig } from '@/config/app.config'

const routes = [
  {
    path: '/',
    element: <BasicLayout />,
    children: [
      { index: true, element: <Navigate to={appConfig.defaultRoute} replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'components', element: <ComponentDemo /> },
      { path: 'system/user', element: <UserManage /> },
      { path: 'system/role', element: <RoleManage /> },
      { path: 'system/menu', element: <MenuManage /> },
      { path: 'monitor/online', element: <OnlineMonitor /> },
      { path: 'monitor/server', element: <ServerMonitor /> },
      { path: '*', element: <Navigate to={appConfig.defaultRoute} replace /> },
    ],
  },
]

export const router = createBrowserRouter(routes)