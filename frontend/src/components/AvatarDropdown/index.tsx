import { Avatar, Dropdown } from 'antd'
import { LogoutOutlined } from '@ant-design/icons'
import type { AvatarDropdownProps } from './types'
import './style.css'

export default function AvatarDropdown({ user, extraMenus, onLogout, onMenuClick }: AvatarDropdownProps) {
  const items = [
    ...(extraMenus || []),
    ...(extraMenus?.length ? [{ type: 'divider' as const }] : []),
    { key: 'profile', label: '个人中心' },
    { key: 'settings', label: '账户设置' },
    { type: 'divider' as const },
    { key: 'logout', label: '退出登录', icon: <LogoutOutlined />, danger: true },
  ]
  const handleClick = ({ key }: { key: string }) => {
    if (key === 'logout' && onLogout) onLogout()
    else if (onMenuClick) onMenuClick(key)
  }
  return (
    <Dropdown menu={{ items, onClick: handleClick }} placement="bottomRight">
      <div className="ruyi-avatar-dropdown">
        <Avatar size={32} src={user?.avatar} />
        <span className="ruyi-avatar-name">{user?.nickname || '...'}</span>
      </div>
    </Dropdown>
  )
}