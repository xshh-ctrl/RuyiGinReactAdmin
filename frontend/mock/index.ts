import Mock from 'mockjs'

const Random = Mock.Random

/** 用户信息 Mock */
export const userInfo = {
  code: 200,
  message: 'success',
  data: {
    id: 1,
    username: 'admin',
    nickname: 'Sz · 如意管家',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Sz&backgroundColor=1668dc&textColor=ffffff',
    roles: ['超级管理员'],
    permissions: ['*:*:*'],
  },
}

/** 菜单 Mock */
export const menus = {
  code: 200,
  message: 'success',
  data: [
    {
      key: '/dashboard',
      icon: 'DashboardOutlined',
      label: '仪表盘',
      path: '/dashboard',
    },
    {
      key: '/system',
      icon: 'SettingOutlined',
      label: '系统管理',
      path: '/system',
      children: [
        { key: '/system/user', label: '用户管理', path: '/system/user' },
        { key: '/system/role', label: '角色管理', path: '/system/role' },
        { key: '/system/menu', label: '菜单管理', path: '/system/menu' },
      ],
    },
    {
      key: '/monitor',
      icon: 'MonitorOutlined',
      label: '系统监控',
      path: '/monitor',
      children: [
        { key: '/monitor/online', label: '在线用户', path: '/monitor/online' },
        { key: '/monitor/server', label: '服务监控', path: '/monitor/server' },
      ],
    },
  ],
}

/** 仪表盘统计卡片 Mock */
const dashboardStats = {
  code: 200,
  message: 'success',
  data: [
    { title: '今日访问', value: Random.integer(1000, 9999), icon: 'EyeOutlined', color: '#1668DC', suffix: '次' },
    { title: '活跃用户', value: Random.integer(500, 5000), icon: 'TeamOutlined', color: '#52C41A', suffix: '人' },
    { title: '订单数量', value: Random.integer(100, 999), icon: 'ShoppingOutlined', color: '#FAAD14', suffix: '单' },
    { title: '服务调用量', value: Random.integer(10000, 99999), icon: 'ApiOutlined', color: '#B8332B', suffix: '次' },
  ],
}

/** 7天趋势 Mock */
const weeklyTrend = {
  code: 200,
  message: 'success',
  data: Array.from({ length: 7 }, (_, i) => ({
    date: `07-${String(8 + i).padStart(2, '0')}`,
    visits: Random.integer(800, 3000),
    orders: Random.integer(100, 500),
  })),
}

/** 系统公告 Mock */
const announcements = {
  code: 200,
  message: 'success',
  data: [
    { id: 1, title: '如意管理系统 v0.1.0 正式发布', time: '2026-07-14 10:00', type: 'success' },
    { id: 2, title: '系统将于本周六凌晨进行例行维护', time: '2026-07-13 16:30', type: 'warning' },
    { id: 3, title: '新功能：智能数据分析模块已上线', time: '2026-07-12 09:15', type: 'info' },
    { id: 4, title: '安全更新：请及时更新至最新版本', time: '2026-07-11 14:20', type: 'error' },
  ],
}

/** 快捷入口 Mock */
const shortcuts = {
  code: 200,
  message: 'success',
  data: [
    { id: 1, title: '用户管理', icon: 'UserOutlined', path: '/system/user' },
    { id: 2, title: '角色管理', icon: 'SafetyOutlined', path: '/system/role' },
    { id: 3, title: '菜单管理', icon: 'MenuOutlined', path: '/system/menu' },
    { id: 4, title: '服务监控', icon: 'DashboardOutlined', path: '/monitor/server' },
    { id: 5, title: '在线用户', icon: 'TeamOutlined', path: '/monitor/online' },
    { id: 6, title: '系统日志', icon: 'FileTextOutlined', path: '/log/operation' },
  ],
}

export default [
  {
    url: '/api/user/info',
    method: 'get',
    response: () => userInfo,
  },
  {
    url: '/api/user/menus',
    method: 'get',
    response: () => menus,
  },
  {
    url: '/api/dashboard/stats',
    method: 'get',
    response: () => dashboardStats,
  },
  {
    url: '/api/dashboard/weekly-trend',
    method: 'get',
    response: () => weeklyTrend,
  },
  {
    url: '/api/dashboard/announcements',
    method: 'get',
    response: () => announcements,
  },
  {
    url: '/api/dashboard/shortcuts',
    method: 'get',
    response: () => shortcuts,
  },
]
