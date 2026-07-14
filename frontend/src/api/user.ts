import request from './request'

export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar: string
  roles: string[]
  permissions: string[]
}

export interface MenuItem {
  key: string
  icon?: string
  label: string
  path: string
  children?: MenuItem[]
}

export const getUserInfo = () =>
  request<UserInfo>('/api/user/info')

export const getMenus = () =>
  request<MenuItem[]>('/api/user/menus')
