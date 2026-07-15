import { useState, useEffect, useCallback, useRef } from 'react'
import { Layout, Menu, Badge, Button, Tooltip } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  GithubOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import type { UserInfo, MenuItem } from '@/api/user'
import { getUserInfo, getMenus } from '@/api/user'
import { getIcon } from '@/utils/iconMap'
import AvatarDropdown from '@/components/AvatarDropdown'
import './BasicLayout.css'

const { Header, Sider, Content } = Layout

export default function BasicLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [menus, setMenus] = useState<MenuItem[]>([])
  const navigate = useNavigate()
  const location = useLocation()
  const layoutRef = useRef<HTMLDivElement>(null)

  const fetchData = useCallback(async () => {
    try {
      const [info, menuData] = await Promise.all([
        getUserInfo(),
        getMenus(),
      ])
      setUserInfo(info)
      setMenus(menuData)
    } catch {
      // interceptor 已处理
    }
  }, [])

  useEffect(() => { void fetchData() }, [fetchData])

  useEffect(() => {
    const el = layoutRef.current
    if (!el) return
    const cards = el.querySelectorAll<HTMLElement>('.ruyi-stat-card, .trend-card, .announce-card, .shortcut-card')
    const handleMouseMove = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
    }
    cards.forEach(c => c.addEventListener('mousemove', handleMouseMove))
    return () => cards.forEach(c => c.removeEventListener('mousemove', handleMouseMove))
  }, [])

  const buildMenuItems = (items: MenuItem[]) =>
    items.map((item) => ({
      key: item.key,
      icon: item.icon ? (() => {
        const Icon = getIcon(item.icon)
        return Icon ? <Icon /> : null
      })() : undefined,
      label: item.label,
      path: item.path,
      children: item.children
        ? item.children.map((child) => ({
            key: child.key,
            label: child.label,
            icon: child.icon ? (() => {
              const Icon = getIcon(child.icon)
              return Icon ? <Icon /> : null
            })() : undefined,
            path: child.path,
          }))
        : undefined,
    }))

  const findMenuItemPath = (items: MenuItem[], key: string): string | undefined => {
    for (const item of items) {
      if (item.key === key) return item.path
      if (item.children) {
        const found = findMenuItemPath(item.children, key)
        if (found) return found
      }
    }
    return undefined
  }

  const handleMenuClick = ({ key }: { key: string }) => {
    const path = findMenuItemPath(menus, key)
    if (path && !path.endsWith('/')) {
      navigate(path)
    }
  }

  return (
    <Layout className="ruyi-layout" ref={layoutRef}>
      <Header className="ruyi-header">
        <div className="ruyi-header-left">
          <Button type="text" className="ruyi-collapse-btn"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)} />
          <div className="ruyi-logo">
            <span className="ruyi-logo-symbol">瑞</span>
            <span className="ruyi-logo-text">如意管理系统</span>
          </div>
        </div>
        <div className="ruyi-header-right">
          <Tooltip title="GitHub"><Button type="text" icon={<GithubOutlined />} /></Tooltip>
          <Badge count={5} size="small"><Button type="text" icon={<BellOutlined />} /></Badge>
          {userInfo && (
            <AvatarDropdown
              user={{ avatar: userInfo.avatar, nickname: userInfo.nickname }}
              onLogout={() => navigate('/login')}
            />
          )}
        </div>
      </Header>
      <Layout className="ruyi-body">
        <Sider className="ruyi-sider" trigger={null} collapsible
          collapsed={collapsed} width={220} collapsedWidth={64} theme="dark">
          <div className="ruyi-sider-deco" />
          <Menu theme="dark" mode="inline"
            selectedKeys={[location.pathname]} defaultOpenKeys={['/system', '/monitor']}
            items={buildMenuItems(menus)} onClick={handleMenuClick}
            className="ruyi-menu" />
        </Sider>
        <Content className="ruyi-content" id="ruyi-content-scroll">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}