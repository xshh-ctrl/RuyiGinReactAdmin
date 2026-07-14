import request from './request'

export interface DashboardStat {
  title: string
  value: number
  icon: string
  color: string
  suffix: string
}

export interface WeeklyTrendItem {
  date: string
  visits: number
  orders: number
}

export interface Announcement {
  id: number
  title: string
  time: string
  type: string
}

export interface Shortcut {
  id: number
  title: string
  icon: string
  path: string
}

export const getDashboardStats = () =>
  request<DashboardStat[]>('/api/dashboard/stats')

export const getWeeklyTrend = () =>
  request<WeeklyTrendItem[]>('/api/dashboard/weekly-trend')

export const getAnnouncements = () =>
  request<Announcement[]>('/api/dashboard/announcements')

export const getShortcuts = () =>
  request<Shortcut[]>('/api/dashboard/shortcuts')
