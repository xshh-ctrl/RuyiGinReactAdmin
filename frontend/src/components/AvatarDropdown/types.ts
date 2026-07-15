import type { MenuProps } from 'antd'

export interface AvatarDropdownProps {
  user: { avatar?: string; nickname: string }
  extraMenus?: MenuProps['items']
  onLogout?: () => void
  onMenuClick?: (key: string) => void
}