import { usePermission } from '@/hooks/usePermission'

/**
 * 按钮权限组件
 * 用法: <Permission code="system:user:add"><Button>新增</Button></Permission>
 */
export function Permission({
  code,
  children,
  fallback = null,
}: {
  code: string
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const { hasPermission } = usePermission()
  if (!hasPermission(code)) return <>{fallback}</>
  return <>{children}</>
}