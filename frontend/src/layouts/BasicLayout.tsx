import { useState, useEffect, useCallback } from 'react'
import { Layout, Menu, Avatar, Dropdown, Badge, Button, Tooltip } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  LogoutOutlined,
  GithubOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import type { UserInfo, MenuItem } from '@/api/user'
import { getUserInfo, getMenus } from '@/api/user'
import { getIcon } from '@/utils/iconMap'
import './BasicLayout.css'

const { Header, Sider, Content } = Layout

export default function BasicLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [menus, setMenus] = useState<MenuItem[]>([])
  const navigate = useNavigate()
  const location = useLocation()

  const fetchData = useCallback(async () => {
    try {
      const [info, menuData] = await Promise.all([
        getUserInfo(),
        getMenus(),
      ])
      setUserInfo(info)
      setMenus(menuData)
    } catch (e) {
      // 错误已由 interceptor 处理
    }
    void 0 // silence unused
  }, [])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  const buildMenuItems = (items: MenuItem[]) =>
    items.map((item) => ({
      key: item.key,
      icon: item.icon ? (() => {
        const Icon = getIcon(item.icon)
        return Icon ? <Icon /> : null
      })() : undefined,
      label: item.label,
      children: item.children
        ? item.children.map((child) => ({
            key: child.key,
            label: child.label,
          }))
        : undefined,
    }))

  const userMenu = {
    items: [
      { key: 'profile', label: '个人中心' },
      { key: 'settings', label: '账户设置' },
      { type: 'divider' as const },
      { key: 'logout', label: '退出登录', icon: <LogoutOutlined /> },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === 'logout') {
        navigate('/login')
      }
    },
  }

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key)
  }

  return (
    <Layout className="ruyi-layout">
      {/* ========== 顶部 Header —— 固定高度 64px ========== */}
      <Header className="ruyi-header">
        <div className="ruyi-header-left">
          <Button
            type="text"
            className="ruyi-collapse-btn"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />
          <div className="ruyi-logo">
            <span className="ruyi-logo-symbol 瑞">瑞</span>
            <span className="ruyi-logo-text">如意管理系统</span>
          </div>
        </div>

        <div className="ruyi-header-right">
          <Tooltip title="GitHub">
            <Button type="text" icon={<GithubOutlined />} />
          </Tooltip>
          <Badge count={5} size="small">
            <Button type="text" icon={<BellOutlined />} />
          </Badge>
          <Dropdown menu={userMenu} placement="bottomRight">
            <div className="ruyi-user-dropdown">
              <Avatar size={32} src={userInfo?.avatar} />
              <span className="ruyi-username">{userInfo?.nickname || '加载中...'}</span>
            </div>
          </Dropdown>
        </div>
      </Header>

      <Layout className="ruyi-body">
        {/* ========== 左侧 Sider —— 固定宽度 ========== */}
        <Sider
          className="ruyi-sider"
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={220}
          collapsedWidth={64}
          theme="dark"
        >
          <div className="ruyi-sider-deco" />
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[location.pathname]}
            defaultOpenKeys={['/system', '/monitor']}
            items={buildMenuItems(menus)}
            onClick={handleMenuClick}
            className="ruyi-menu"
          />
        </Sider>

        {/* ========== 内容区 —— 自适应，超出滚动 ========== */}
        <Content className="ruyi-content" id="ruyi-content-scroll">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
