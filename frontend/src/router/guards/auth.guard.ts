import { useAuthStore } from '@/store/auth.store'
import { appConfig } from '@/config/app.config'

/** 白名单路由（无需登录） */
const whiteList = ['/login', '/register', '/forgot-password']

/**
 * 路由守卫 —— 检查登录态
 * 返回 redirect 路径或 null（放行）
 */
export function authGuard(to: string): string | null {
  const token = useAuthStore.getState().token

  // 白名单 → 放行
  if (whiteList.includes(to)) return null

  // 未登录 → 跳登录
  if (!token) return `/login?redirect=${encodeURIComponent(to)}`

  return null
}

/**
 * 获取登录后默认路由
 */
export function getDefaultRoute(): string {
  const menus = useAuthStore.getState().menus
  return menus.length > 0 ? menus[0].path || appConfig.defaultRoute : appConfig.defaultRoute
}