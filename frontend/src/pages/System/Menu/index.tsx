import { useState } from 'react'
import { Button, Tag, Space, Tree } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import DetailDrawer from '@/components/DetailDrawer'
import type { DataNode } from 'antd/es/tree'

const mockMenuData: DataNode[] = [
  {
    title: '仪表盘',
    key: '/dashboard',
    icon: 'DashboardOutlined',
    children: [],
  },
  {
    title: '系统管理',
    key: '/system',
    icon: 'SettingOutlined',
    children: [
      { title: '用户管理', key: '/system/user', icon: 'UserOutlined' },
      { title: '角色管理', key: '/system/role', icon: 'TeamOutlined' },
      { title: '菜单管理', key: '/system/menu', icon: 'MenuOutlined' },
    ],
  },
  {
    title: '系统监控',
    key: '/monitor',
    icon: 'MonitorOutlined',
    children: [
      { title: '在线用户', key: '/monitor/online', icon: 'EyeOutlined' },
      { title: '服务监控', key: '/monitor/server', icon: 'ApiOutlined' },
    ],
  },
]

export default function MenuManage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [detail, setDetail] = useState<any>(null)
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  return (
    <PageContainer title="菜单管理" extra={<Button type="primary" icon={<PlusOutlined />}>新增菜单</Button>}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 16 }}>
        <Tree
          treeData={mockMenuData}
          selectedKeys={selectedKeys}
          onSelect={(keys) => setSelectedKeys(keys)}
          defaultExpandAll
          showLine
          style={{ maxHeight: 500, overflowY: 'auto' }}
        />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Space>
            <Button icon={<EditOutlined />}>编辑</Button>
            <Button icon={<DeleteOutlined />} danger>删除</Button>
            <Button type="primary">保存</Button>
          </Space>
        </div>
      </div>

      <DetailDrawer
        title="菜单详情"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        dataSource={detail}
        items={[
          { label: '菜单名称', value: 'title' },
          { label: '路由地址', value: 'key', render: (v: string) => <Tag color="blue">{v}</Tag> },
          { label: '图标', value: 'icon' },
          { label: '排序', value: 'sort' },
          { label: '状态', value: 'status', render: (v: number) => v === 1 ? <Tag color="green">显示</Tag> : <Tag color="red">隐藏</Tag> },
        ]}
      />
    </PageContainer>
  )
}