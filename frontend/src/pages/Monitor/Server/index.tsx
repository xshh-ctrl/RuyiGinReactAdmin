import { useState, useEffect } from 'react'
import { Button, Tag, Card, Row, Col, Typography, Progress, Space } from 'antd'
import { ReloadOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'

const { Title, Text, Paragraph } = Typography

interface ServiceItem {
  name: string
  status: 'online' | 'offline' | 'warning'
  responseTime: number
  uptime: string
  memory: number
  cpu: number
}

const mockServices: ServiceItem[] = [
  { name: '用户服务', status: 'online', responseTime: 23, uptime: '99.9%', memory: 35, cpu: 28 },
  { name: '权限服务', status: 'online', responseTime: 18, uptime: '99.8%', memory: 28, cpu: 22 },
  { name: '消息服务', status: 'warning', responseTime: 156, uptime: '98.5%', memory: 65, cpu: 58 },
  { name: '缓存服务', status: 'online', responseTime: 5, uptime: '100%', memory: 45, cpu: 15 },
  { name: '数据库服务', status: 'online', responseTime: 45, uptime: '99.95%', memory: 72, cpu: 35 },
  { name: '文件服务', status: 'online', responseTime: 38, uptime: '99.7%', memory: 55, cpu: 20 },
]

export default function ServerMonitor() {
  const [refreshing, setRefreshing] = useState(false)
  const [services, setServices] = useState(mockServices)

  useEffect(() => {
    const timer = setInterval(() => {
      refreshData()
    }, 30000)
    return () => clearInterval(timer)
  }, [])

  const refreshData = () => {
    setRefreshing(true)
    setTimeout(() => {
      setServices(mockServices.map(s => ({
        ...s,
        responseTime: s.responseTime + Math.floor(Math.random() * 20) - 10,
      })))
      setRefreshing(false)
    }, 1000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircleOutlined style={{ color: '#52C41A' }} />
      case 'offline': return <CloseCircleOutlined style={{ color: '#FF4D4F' }} />
      case 'warning': return <CloseCircleOutlined style={{ color: '#FAAD14' }} />
      default: return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'green'
      case 'offline': return 'red'
      case 'warning': return 'orange'
      default: return 'default'
    }
  }

  const serverInfo = [
    { label: '服务器名称', value: 'ruyi-server-01' },
    { label: 'IP地址', value: '192.168.1.100' },
    { label: '操作系统', value: 'Linux Ubuntu 22.04' },
    { label: '内核版本', value: '5.15.0' },
    { label: '运行时间', value: '15天 8小时' },
    { label: '启动时间', value: '2026-07-01 02:30:00' },
  ]

  return (
    <PageContainer title="服务监控" extra={<Button icon={<ReloadOutlined />} loading={refreshing} onClick={refreshData}>刷新</Button>}>
      <Card title="服务器信息" bordered={false} style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          {serverInfo.map((item) => (
            <Col xs={12} sm={8} key={item.label}>
              <Text type="secondary">{item.label}</Text>
              <Paragraph style={{ margin: '4px 0 0 0' }}>{item.value}</Paragraph>
            </Col>
          ))}
        </Row>
      </Card>

      <Card title="系统资源" bordered={false} style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <div style={{ textAlign: 'center', padding: 16 }}>
              <Title level={4} style={{ color: '#1668DC', margin: 0 }}>CPU</Title>
              <Progress type="circle" percent={65} strokeColor="#1668DC" style={{ marginTop: 16 }} />
            </div>
          </Col>
          <Col xs={24} lg={8}>
            <div style={{ textAlign: 'center', padding: 16 }}>
              <Title level={4} style={{ color: '#06B6D4', margin: 0 }}>内存</Title>
              <Progress type="circle" percent={52} strokeColor="#06B6D4" style={{ marginTop: 16 }} />
            </div>
          </Col>
          <Col xs={24} lg={8}>
            <div style={{ textAlign: 'center', padding: 16 }}>
              <Title level={4} style={{ color: '#C9A45C', margin: 0 }}>磁盘</Title>
              <Progress type="circle" percent={78} strokeColor="#C9A45C" style={{ marginTop: 16 }} />
            </div>
          </Col>
        </Row>
      </Card>

      <Card title="服务状态" bordered={false}>
        <Row gutter={[16, 16]}>
          {services.map((service) => (
            <Col xs={24} sm={12} lg={8} key={service.name}>
              <Card bordered={false} className="service-card" hoverable>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Space>
                    {getStatusIcon(service.status)}
                    <Text>{service.name}</Text>
                  </Space>
                  <Tag color={getStatusColor(service.status)}>
                    {service.status === 'online' ? '运行中' : service.status === 'offline' ? '已停止' : '警告'}
                  </Tag>
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>
                  <div>响应时间: <Text code>{service.responseTime}ms</Text></div>
                  <div style={{ marginTop: 4 }}>运行率: <Text code>{service.uptime}</Text></div>
                </div>
                <Progress percent={service.cpu} strokeColor="#1668DC" style={{ marginTop: 12 }} showInfo={false} />
                <div style={{ fontSize: 11, color: '#94A3B8', textAlign: 'right', marginTop: 4 }}>CPU {service.cpu}%</div>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      <Card title="网络流量" bordered={false} style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12}>
            <div style={{ textAlign: 'center' }}>
              <Title level={4} style={{ color: '#1668DC', margin: 0 }}>入站流量</Title>
              <Paragraph style={{ margin: '8px 0 0 0' }}>12.5 MB/s</Paragraph>
              <Progress percent={45} strokeColor="#1668DC" style={{ marginTop: 8 }} />
            </div>
          </Col>
          <Col xs={12}>
            <div style={{ textAlign: 'center' }}>
              <Title level={4} style={{ color: '#06B6D4', margin: 0 }}>出站流量</Title>
              <Paragraph style={{ margin: '8px 0 0 0' }}>8.3 MB/s</Paragraph>
              <Progress percent={32} strokeColor="#06B6D4" style={{ marginTop: 8 }} />
            </div>
          </Col>
        </Row>
      </Card>
    </PageContainer>
  )
}