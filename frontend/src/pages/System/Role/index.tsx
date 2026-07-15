import { useState } from 'react'
import { Button, Tag, Space } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import ProTable from '@/components/ProTable'
import SearchForm from '@/components/SearchForm'
import DetailDrawer from '@/components/DetailDrawer'
import type { SearchField } from '@/components/SearchForm/types'

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '角色名称', dataIndex: 'name', key: 'name' },
  { title: '角色标识', dataIndex: 'code', key: 'code', render: (c: string) => <Tag color="blue">{c}</Tag> },
  { title: '用户数', dataIndex: 'userCount', key: 'userCount', width: 100 },
  { title: '状态', dataIndex: 'status', key: 'status', render: (s: number) => s === 1 ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag> },
  { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 180 },
  { title: '操作', key: 'action', width: 200, render: () => (
    <Space>
      <Button type="link" icon={<EyeOutlined />}>查看</Button>
      <Button type="link" icon={<EditOutlined />}>编辑</Button>
      <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
    </Space>
  )},
]

const fields: SearchField[] = [
  { name: 'name', label: '角色名称', placeholder: '请输入角色名称' },
  { name: 'code', label: '角色标识', placeholder: '请输入角色标识' },
  { name: 'status', label: '状态', type: 'select', options: [{ label: '全部', value: '' }, { label: '启用', value: '1' }, { label: '禁用', value: '0' }] },
]

const mockData = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: ['超级管理员', '系统管理员', '内容管理员', '运营专员', '客服人员', '财务人员', '审计人员', '访客'][i],
  code: ['super_admin', 'system_admin', 'content_admin', 'operation', 'customer', 'finance', 'audit', 'visitor'][i],
  userCount: [1, 5, 12, 20, 8, 3, 2, 0][i],
  status: i === 7 ? 0 : 1,
  description: ['拥有系统最高权限', '管理系统配置', '管理内容发布', '日常运营工作', '客户服务支持', '财务管理', '安全审计', '临时访问权限'][i],
  createdAt: `2026-07-${String(i + 5).padStart(2, '0')} 09:00:00`,
}))

export default function RoleManage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [detail, setDetail] = useState<any>(null)

  return (
    <PageContainer title="角色管理" extra={<Button type="primary" icon={<PlusOutlined />}>新增角色</Button>}>
      <ProTable
        columns={columns}
        searchFields={fields}
        dataSource={mockData}
        toolbar={<Button type="primary" size="small">批量导出</Button>}
        tableProps={{ rowSelection: { type: 'checkbox' } }}
        defaultPageSize={6}
      />

      <DetailDrawer
        title="角色详情"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        dataSource={detail}
        items={[
          { label: 'ID', value: 'id' },
          { label: '角色名称', value: 'name' },
          { label: '角色标识', value: 'code', render: (v: string) => <Tag color="blue">{v}</Tag> },
          { label: '用户数', value: 'userCount' },
          { label: '状态', value: 'status', render: (v: number) => v === 1 ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag> },
          { label: '描述', value: 'description' },
          { label: '创建时间', value: 'createdAt' },
        ]}
      />
    </PageContainer>
  )
}