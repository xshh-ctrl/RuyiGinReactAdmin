import { success } from '../utils/response'

export default [
  {
    url: '/api/user/info',
    method: 'get',
    response: () => success({
      id: 1,
      username: 'admin',
      nickname: 'Sz · 如意管家',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Sz&backgroundColor=1668dc&textColor=ffffff',
      roles: ['超级管理员'],
      permissions: ['*:*:*'],
    }),
  },
  {
    url: '/api/user/menus',
    method: 'get',
    response: () => success([
      { key: '/dashboard', icon: 'DashboardOutlined', label: '仪表盘', path: '/dashboard' },
      {
        key: '/system', icon: 'SettingOutlined', label: '系统管理', path: '/system',
        children: [
          { key: '/system/user', icon: 'UserOutlined', label: '用户管理', path: '/system/user' },
          { key: '/system/role', icon: 'TeamOutlined', label: '角色管理', path: '/system/role' },
          { key: '/system/menu', icon: 'MenuOutlined', label: '菜单管理', path: '/system/menu' },
        ],
      },
      {
        key: '/monitor', icon: 'MonitorOutlined', label: '系统监控', path: '/monitor',
        children: [
          { key: '/monitor/online', icon: 'EyeOutlined', label: '在线用户', path: '/monitor/online' },
          { key: '/monitor/server', icon: 'ApiOutlined', label: '服务监控', path: '/monitor/server' },
        ],
      },
    ]),
  },
]
