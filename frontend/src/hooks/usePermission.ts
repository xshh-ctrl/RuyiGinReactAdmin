import { useCallback } from 'react'
import { useAuthStore } from '@/store/auth.store'

/**
 * 权限判断 hook
 * 支持通配符 *: 和逗号分隔多权限（OR 逻辑）
 */
export function usePermission() {
  const permissions = useAuthStore((s) => s.user?.permissions ?? [])

  /** 是否有某个权限（通配符匹配） */
  const hasPermission = useCallback(
    (perm: string): boolean => {
      if (permissions.includes('*:*:*') || permissions.includes('*')) return true
      return permissions.some((p) => {
        if (p === perm) return true
        // 通配符: system:user:* → 匹配 system:user:list
        const pattern = p.replace(/\*/g, '.*')
        return new RegExp(`^${pattern}$`).test(perm)
      })
    },
    [permissions]
  )

  /** 是否有任意一个权限（OR） */
  const hasAnyPermission = useCallback(
    (perms: string[]): boolean => perms.some(hasPermission),
    [hasPermission]
  )

  /** 是否拥有全部权限（AND） */
  const hasAllPermissions = useCallback(
    (perms: string[]): boolean => perms.every(hasPermission),
    [hasPermission]
  )

  return { hasPermission, hasAnyPermission, hasAllPermissions, permissions }
}