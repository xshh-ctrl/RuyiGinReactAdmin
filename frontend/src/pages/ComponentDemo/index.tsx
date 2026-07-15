import { useState } from 'react'
import { Row, Col, Button, Tag, Typography, Space, Card } from 'antd'
import { EyeOutlined, TeamOutlined, ShoppingOutlined, ApiOutlined, PlusOutlined } from '@ant-design/icons'
import StatCard from '@/components/StatCard'
import PageContainer from '@/components/PageContainer'
import ProTable from '@/components/ProTable'
import SearchForm from '@/components/SearchForm'
import DetailDrawer from '@/components/DetailDrawer'
import AvatarDropdown from '@/components/AvatarDropdown'
import { Permission } from '@/directives/permission'
import type { SearchField } from '@/components/SearchForm/types'
import './style.css'

const { Title, Text, Paragraph } = Typography

const demoColumns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '角色', dataIndex: 'role', key: 'role', render: (r: string) => <Tag>{r}</Tag> },
]

const demoFields: SearchField[] = [
  { name: 'name', label: '姓名', placeholder: '请输入姓名' },
  { name: 'role', label: '角色', type: 'select', options: [{ label: '管理员', value: 'admin' }, { label: '用户', value: 'user' }] },
]

const demoData = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: `用户${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 2 === 0 ? '管理员' : '用户',
}))

export default function ComponentDemo() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [detail, setDetail] = useState<any>(null)

  return (
    <PageContainer title="组件展示" extra={<Button type="primary" icon={<PlusOutlined />}>新建</Button>}>
      {/* 1. StatCard */}
      <Title level={5}>StatCard 统计卡片</Title>
      <Row gutter={[16, 16]}>
        <Col xs={12} lg={6}><StatCard title="访问量" value={8846} icon={<EyeOutlined style={{ fontSize: 28, color: '#1668DC' }} />} color="#1668DC" suffix="次" trend={12} /></Col>
        <Col xs={12} lg={6}><StatCard title="活跃用户" value={3210} icon={<TeamOutlined style={{ fontSize: 28, color: '#06B6D4' }} />} color="#06B6D4" suffix="人" trend={8} /></Col>
        <Col xs={12} lg={6}><StatCard title="订单" value={567} icon={<ShoppingOutlined style={{ fontSize: 28, color: '#C9A45C' }} />} color="#C9A45C" suffix="单" trend={-3} /></Col>
        <Col xs={12} lg={6}><StatCard title="API 调用" value={42891} icon={<ApiOutlined style={{ fontSize: 28, color: '#6366F1' }} />} color="#6366F1" suffix="次" trend={23} /></Col>
      </Row>

      {/* 2. SearchForm / ProTable */}
      <Title level={5} style={{ marginTop: 32 }}>SearchForm + ProTable</Title>
      <ProTable
        columns={demoColumns}
        searchFields={demoFields}
        dataSource={demoData}
        toolbar={<Button type="primary" size="small">导出</Button>}
        tableProps={{ rowSelection: { type: 'checkbox' } }}
        defaultPageSize={5}
      />

      {/* 3. AvatarDropdown */}
      <Title level={5} style={{ marginTop: 32 }}>AvatarDropdown 用户下拉</Title>
      <Card style={{ maxWidth: 200 }}>
        <AvatarDropdown
          user={{ nickname: 'Sz · 如意管家', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Sz&backgroundColor=1668dc&textColor=ffffff' }}
          onLogout={() => alert('退出登录')}
          extraMenus={[{ key: 'profile', label: '个人中心' }]}
        />
      </Card>

      {/* 4. DetailDrawer */}
      <Title level={5} style={{ marginTop: 32 }}>DetailDrawer 详情抽屉</Title>
      <Button onClick={() => { setDetail({ id: 1, name: '张三', email: 'zhangsan@test.com', role: '管理员' }); setDrawerOpen(true) }}>
        查看详情
      </Button>
      <DetailDrawer
        title="用户详情"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        dataSource={detail}
        items={[
          { label: 'ID', value: 'id' },
          { label: '姓名', value: 'name' },
          { label: '邮箱', value: 'email' },
          { label: '角色', value: 'role', render: (v: string) => <Tag>{v}</Tag> },
        ]}
      />

      {/* 5. Permission */}
      <Title level={5} style={{ marginTop: 32 }}>Permission 权限组件</Title>
      <Space>
        <Permission code="system:user:add"><Button type="primary">有权限</Button></Permission>
        <Permission code="system:user:delete" fallback={<Button disabled>无权限</Button>}><Button danger>删除</Button></Permission>
      </Space>

      <div style={{ textAlign: 'center', padding: '32px 0', color: '#94A3B8', fontSize: 13 }}>
        如意组件库 · 共 {9} 个通用组件 · 详见各组件目录下的 types.ts
      </div>
    </PageContainer>
  )
}