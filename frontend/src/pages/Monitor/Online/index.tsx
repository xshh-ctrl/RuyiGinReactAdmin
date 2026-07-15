import { useState, useEffect } from 'react'
import { Button, Tag, Space, Card, Row, Col, Avatar, Typography, Progress } from 'antd'
import { ReloadOutlined, LogoutOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import ProTable from '@/components/ProTable'
import SearchForm from '@/components/SearchForm'
import type { SearchField } from '@/components/SearchForm/types'

const { Title, Text } = Typography

const columns = [
  { title: '用户头像', key: 'avatar', width: 80, render: (_, record: any) => <Avatar src={record.avatar} /> },
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '昵称', dataIndex: 'nickname', key: 'nickname' },
  { title: '角色', dataIndex: 'role', key: 'role', render: (r: string) => <Tag>{r}</Tag> },
  { title: '登录IP', dataIndex: 'ip', key: 'ip', render: (ip: string) => <Text code>{ip}</Text> },
  { title: '登录地点', dataIndex: 'location', key: 'location' },
  { title: '登录时间', dataIndex: 'loginTime', key: 'loginTime', width: 180 },
  { title: '在线时长', dataIndex: 'duration', key: 'duration', width: 120 },
  { title: '操作', key: 'action', width: 120, render: () => (
    <Button type="link" danger icon={<LogoutOutlined />}>下线</Button>
  )},
]

const fields: SearchField[] = [
  { name: 'username', label: '用户名', placeholder: '请输入用户名' },
  { name: 'nickname', label: '昵称', placeholder: '请输入昵称' },
  { name: 'role', label: '角色', type: 'select', options: [{ label: '超级管理员', value: 'super' }, { label: '管理员', value: 'admin' }, { label: '普通用户', value: 'user' }] },
]

const mockData = [
  { id: 1, username: 'zhangwei', nickname: '张伟', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=ZhangWei&backgroundColor=1668dc&textColor=ffffff', role: '超级管理员', ip: '192.168.1.101', location: '北京', loginTime: new Date(Date.now()).toLocaleString(), duration: '刚刚' },
  { id: 2, username: 'liqiang', nickname: '李强', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=LiQiang&backgroundColor=06B6D4&textColor=ffffff', role: '管理员', ip: '192.168.1.102', location: '上海', loginTime: new Date(Date.now() - 3600000).toLocaleString(), duration: '1小时' },
  { id: 3, username: 'wangmei', nickname: '王梅', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=WangMei&backgroundColor=C9A45C&textColor=ffffff', role: '普通用户', ip: '10.0.0.5', location: '广州', loginTime: new Date(Date.now() - 7200000).toLocaleString(), duration: '2小时' },
  { id: 4, username: 'zhaohui', nickname: '赵辉', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=ZhaoHui&backgroundColor=6366F1&textColor=ffffff', role: '管理员', ip: '192.168.1.105', location: '深圳', loginTime: new Date(Date.now() - 10800000).toLocaleString(), duration: '3小时' },
  { id: 5, username: 'sunjing', nickname: '孙静', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SunJing&backgroundColor=EC4899&textColor=ffffff', role: '普通用户', ip: '10.0.0.8', location: '杭州', loginTime: new Date(Date.now() - 14400000).toLocaleString(), duration: '4小时' },
  { id: 6, username: 'wuqian', nickname: '吴倩', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=WuQian&backgroundColor=10B981&textColor=ffffff', role: '普通用户', ip: '192.168.1.110', location: '成都', loginTime: new Date(Date.now() - 18000000).toLocaleString(), duration: '5小时' },
  { id: 7, username: 'chenbo', nickname: '陈波', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=ChenBo&backgroundColor=F59E0B&textColor=ffffff', role: '普通用户', ip: '10.0.0.12', location: '武汉', loginTime: new Date(Date.now() - 21600000).toLocaleString(), duration: '6小时' },
  { id: 8, username: 'yangyang', nickname: '杨洋', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=YangYang&backgroundColor=8B5CF6&textColor=ffffff', role: '普通用户', ip: '192.168.1.115', location: '西安', loginTime: new Date(Date.now() - 25200000).toLocaleString(), duration: '7小时' },
]

export default function OnlineMonitor() {
  const [refreshing, setRefreshing] = useState(false)
  const [data, setData] = useState(mockData)

  useEffect(() => {
    const timer = setInterval(() => {
      refreshData()
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  const refreshData = () => {
    setRefreshing(true)
    setTimeout(() => {
      setData(mockData)
      setRefreshing(false)
    }, 1000)
  }

  const stats = [
    { title: '总在线人数', value: data.length, color: '#1668DC' },
    { title: '管理员', value: data.filter(d => d.role === '超级管理员' || d.role === '管理员').length, color: '#06B6D4' },
    { title: '普通用户', value: data.filter(d => d.role === '普通用户').length, color: '#C9A45C' },
    { title: '系统负载', value: '65%', color: '#6366F1' },
  ]

  return (
    <PageContainer title="在线用户" extra={<Button icon={<ReloadOutlined />} loading={refreshing} onClick={refreshData}>刷新</Button>}>
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {stats.map((item) => (
          <Col xs={24} sm={12} lg={6} key={item.title}>
            <Card bordered={false}>
              <div style={{ textAlign: 'center' }}>
                <Title level={3} style={{ color: item.color, margin: 0 }}>{item.value}</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>{item.title}</Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <ProTable
        columns={columns}
        searchFields={fields}
        dataSource={data}
        toolbar={<Button type="primary" size="small">批量下线</Button>}
        tableProps={{ rowSelection: { type: 'checkbox' } }}
        defaultPageSize={6}
      />

      <Card title="系统负载" bordered={false} style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12}>
            <div>CPU 使用率</div>
            <Progress percent={65} strokeColor="#1668DC" style={{ marginTop: 8 }} />
          </Col>
          <Col xs={12}>
            <div>内存使用率</div>
            <Progress percent={45} strokeColor="#06B6D4" style={{ marginTop: 8 }} />
          </Col>
        </Row>
      </Card>
    </PageContainer>
  )
}