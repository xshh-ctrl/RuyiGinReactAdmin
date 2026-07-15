import Mock from 'mockjs'
import { success } from '../utils/response'

const Random = Mock.Random

export default [
  {
    url: '/api/dashboard/stats',
    method: 'get',
    response: () => success([
      { title: '今日访问', value: Random.integer(1000, 9999), icon: 'EyeOutlined', color: '#1668DC', suffix: '次' },
      { title: '活跃用户', value: Random.integer(500, 5000), icon: 'TeamOutlined', color: '#52C41A', suffix: '人' },
      { title: '订单数量', value: Random.integer(100, 999), icon: 'ShoppingOutlined', color: '#FAAD14', suffix: '单' },
      { title: '服务调用量', value: Random.integer(10000, 99999), icon: 'ApiOutlined', color: '#B8332B', suffix: '次' },
    ]),
  },
  {
    url: '/api/dashboard/weekly-trend',
    method: 'get',
    response: () => success(
      Array.from({ length: 7 }, (_, i) => ({
        date: `07-${String(8 + i).padStart(2, '0')}`,
        visits: Random.integer(800, 3000),
        orders: Random.integer(100, 500),
      }))
    ),
  },
  {
    url: '/api/dashboard/announcements',
    method: 'get',
    response: () => success([
      { id: 1, title: '如意管理系统 v0.1.0 正式发布', time: '2026-07-14 10:00', type: 'success' },
      { id: 2, title: '系统将于本周六凌晨进行例行维护', time: '2026-07-13 16:30', type: 'warning' },
      { id: 3, title: '新功能：智能数据分析模块已上线', time: '2026-07-12 09:15', type: 'info' },
      { id: 4, title: '安全更新：请及时更新至最新版本', time: '2026-07-11 14:20', type: 'error' },
    ]),
  },
  {
    url: '/api/dashboard/shortcuts',
    method: 'get',
    response: () => success([
      { id: 1, title: '用户管理', icon: 'UserOutlined', path: '/system/user' },
      { id: 2, title: '角色管理', icon: 'SafetyOutlined', path: '/system/role' },
      { id: 3, title: '菜单管理', icon: 'MenuOutlined', path: '/system/menu' },
      { id: 4, title: '服务监控', icon: 'DashboardOutlined', path: '/monitor/server' },
      { id: 5, title: '在线用户', icon: 'TeamOutlined', path: '/monitor/online' },
      { id: 6, title: '系统日志', icon: 'FileTextOutlined', path: '/log/operation' },
    ]),
  },
]
