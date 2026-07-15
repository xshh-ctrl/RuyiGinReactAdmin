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
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '昵称', dataIndex: 'nickname', key: 'nickname' },
  { title: '角色', dataIndex: 'role', key: 'role', render: (r: string) => <Tag>{r}</Tag> },
  { title: '状态', dataIndex: 'status', key: 'status', render: (s: number) => s === 1 ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag> },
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
  { name: 'username', label: '用户名', placeholder: '请输入用户名' },
  { name: 'nickname', label: '昵称', placeholder: '请输入昵称' },
  { name: 'role', label: '角色', type: 'select', options: [{ label: '超级管理员', value: 'super' }, { label: '管理员', value: 'admin' }, { label: '普通用户', value: 'user' }] },
  { name: 'status', label: '状态', type: 'select', options: [{ label: '全部', value: '' }, { label: '启用', value: '1' }, { label: '禁用', value: '0' }] },
]

const mockData = [
  { id: 1, username: 'zhangwei', nickname: '张伟', role: '超级管理员', status: 1, createdAt: '2026-07-01 10:30:00' },
  { id: 2, username: 'liqiang', nickname: '李强', role: '普通用户', status: 1, createdAt: '2026-07-02 10:30:00' },
  { id: 3, username: 'wangmei', nickname: '王梅', role: '普通用户', status: 1, createdAt: '2026-07-03 10:30:00' },
  { id: 4, username: 'zhaohui', nickname: '赵辉', role: '管理员', status: 1, createdAt: '2026-07-04 10:30:00' },
  { id: 5, username: 'sunjing', nickname: '孙静', role: '普通用户', status: 1, createdAt: '2026-07-05 10:30:00' },
  { id: 6, username: 'zhoutao', nickname: '周涛', role: '普通用户', status: 0, createdAt: '2026-07-06 10:30:00' },
  { id: 7, username: 'wuqian', nickname: '吴倩', role: '管理员', status: 1, createdAt: '2026-07-07 10:30:00' },
  { id: 8, username: 'chenbo', nickname: '陈波', role: '普通用户', status: 1, createdAt: '2026-07-08 10:30:00' },
  { id: 9, username: 'yangyang', nickname: '杨洋', role: '普通用户', status: 1, createdAt: '2026-07-09 10:30:00' },
  { id: 10, username: 'huangying', nickname: '黄颖', role: '管理员', status: 1, createdAt: '2026-07-10 10:30:00' },
  { id: 11, username: 'linfeng', nickname: '林峰', role: '普通用户', status: 0, createdAt: '2026-07-11 10:30:00' },
  { id: 12, username: 'zhoujing', nickname: '周静', role: '普通用户', status: 1, createdAt: '2026-07-12 10:30:00' },
]

export default function UserManage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [detail, setDetail] = useState<any>(null)

  return (
    <PageContainer title="用户管理" extra={<Button type="primary" icon={<PlusOutlined />}>新增用户</Button>}>
      <ProTable
        columns={columns}
        searchFields={fields}
        dataSource={mockData}
        toolbar={<Button type="primary" size="small">批量导出</Button>}
        tableProps={{ rowSelection: { type: 'checkbox' } }}
        defaultPageSize={6}
      />

      <DetailDrawer
        title="用户详情"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        dataSource={detail}
        items={[
          { label: 'ID', value: 'id' },
          { label: '用户名', value: 'username' },
          { label: '昵称', value: 'nickname' },
          { label: '角色', value: 'role', render: (v: string) => <Tag>{v}</Tag> },
          { label: '状态', value: 'status', render: (v: number) => v === 1 ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag> },
          { label: '创建时间', value: 'createdAt' },
        ]}
      />
    </PageContainer>
  )
}