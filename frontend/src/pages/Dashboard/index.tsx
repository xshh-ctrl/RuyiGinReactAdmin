import { useState, useEffect, useCallback } from 'react'
import { Row, Col, Card, Statistic, Tag, Typography, Space, Divider } from 'antd'
import {
  ArrowUpOutlined,
  ClockCircleOutlined,
  RightOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { getIcon } from '@/utils/iconMap'
import {
  getDashboardStats,
  getWeeklyTrend,
  getAnnouncements,
  getShortcuts,
} from '@/api/dashboard'
import type {
  DashboardStat,
  WeeklyTrendItem,
  Announcement,
  Shortcut,
} from '@/api/dashboard'
import './Dashboard.css'

const { Title, Text, Paragraph } = Typography

const tagColorMap: Record<string, string> = {
  success: 'green',
  warning: 'orange',
  info: 'blue',
  error: 'red',
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState<DashboardStat[]>([])
  const [trend, setTrend] = useState<WeeklyTrendItem[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [shortcuts, setShortcuts] = useState<Shortcut[]>([])

  const fetchData = useCallback(async () => {
    try {
      const [s, t, a, sc] = await Promise.all([
        getDashboardStats(),
        getWeeklyTrend(),
        getAnnouncements(),
        getShortcuts(),
      ])
      setStats(s)
      setTrend(t)
      setAnnouncements(a)
      setShortcuts(sc)
    } catch {
      // interceptor 已处理
    }
  }, [])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  return (
    <div className="dashboard-wrapper">
      {/* ===== 欢迎横幅 ===== */}
      <Card className="welcome-banner" bordered={false}>
        <div className="welcome-content">
          <div>
            <Title level={4} style={{ color: '#fff', margin: 0 }}>
              🙏 如意如意，万事顺意
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>
              欢迎回到如意管理系统 · 今天是 {dayjs().format('YYYY年MM月DD日 dddd')}
            </Text>
          </div>
          <div className="welcome-emblem">如意</div>
        </div>
      </Card>

      {/* ===== 统计卡片 ===== */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {stats.map((item) => {
          const Icon = item.icon ? getIcon(item.icon) : undefined
          return (
            <Col xs={24} sm={12} lg={6} key={item.title}>
              <Card className="stat-card" bordered={false}>
                <div className="stat-inner">
                  <div className="stat-icon-wrap" style={{ background: `${item.color}15` }}>
                    {Icon && <Icon style={{ fontSize: 28, color: item.color }} />}
                  </div>
                  <div className="stat-info">
                    <Text type="secondary" style={{ fontSize: 13 }}>{item.title}</Text>
                    <div className="stat-value">
                      <span style={{ fontSize: 28, fontWeight: 700, color: '#1F2937' }}>
                        {item.value.toLocaleString()}
                      </span>
                      <Text type="secondary" style={{ fontSize: 12, marginLeft: 4 }}>{item.suffix}</Text>
                    </div>
                    <Text style={{ fontSize: 12, color: '#52C41A' }}>
                      <ArrowUpOutlined /> 较昨日 +{Math.floor(Math.random() * 20 + 1)}%
                    </Text>
                  </div>
                </div>
              </Card>
            </Col>
          )
        })}
      </Row>

      {/* ===== 趋势图 + 公告 ===== */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }} className="row-stretch">
        <Col xs={24} lg={16}>
          <Card
            title="📊 近7天访问趋势"
            bordered={false}
            className="trend-card"
            extra={<Tag color="blue">实时</Tag>}
          >
            {/* 纯 CSS 柱状图——无需额外图表库 */}
            <div className="bar-chart">
              {trend.map((d, i) => {
                const maxVal = Math.max(...trend.map((t) => t.visits), 1)
                const h1 = (d.visits / maxVal) * 100
                const maxOrd = Math.max(...trend.map((t) => t.orders), 1)
                const h2 = (d.orders / maxOrd) * 100
                return (
                  <div className="bar-group" key={i}>
                    <div className="bar-pair">
                      <div className="bar bar-visits" style={{ height: `${h1}%` }} />
                      <div className="bar bar-orders" style={{ height: `${h2 * 0.7}%` }} />
                    </div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{d.date}</Text>
                  </div>
                )
              })}
            </div>
            <div className="chart-legend">
              <span><i className="dot dot-visits" /> 访问量</span>
              <span><i className="dot dot-orders" /> 订单数</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title="📢 系统公告"
            bordered={false}
            className="announce-card"
            extra={<a>全部 <RightOutlined /></a>}
          >
            {announcements.map((a) => (
              <div key={a.id} className="announce-item">
                <Tag color={tagColorMap[a.type] || 'default'} style={{ marginRight: 8 }}>
                  {a.type === 'success' ? '发布' : a.type === 'warning' ? '维护' : a.type === 'error' ? '安全' : '通知'}
                </Tag>
                <Text className="announce-title" ellipsis>{a.title}</Text>
                <div className="announce-time">
                  <ClockCircleOutlined style={{ marginRight: 4 }} />
                  <Text type="secondary" style={{ fontSize: 12 }}>{a.time}</Text>
                </div>
              </div>
            ))}
          </Card>
        </Col>
      </Row>

      {/* ===== 快捷入口 ===== */}
      <Card
        title="⚡ 快捷入口"
        bordered={false}
        className="shortcut-card"
        style={{ marginTop: 16 }}
      >
        <Row gutter={[16, 16]}>
          {shortcuts.map((s) => {
            const Icon = getIcon(s.icon)
            return (
              <Col xs={12} sm={8} md={4} key={s.id}>
                <div className="shortcut-item" onClick={() => navigate(s.path)}>
                  {Icon && <Icon className="shortcut-icon" />}
                  <Text style={{ fontSize: 13 }}>{s.title}</Text>
                </div>
              </Col>
            )
          })}
        </Row>
      </Card>

      <Divider />
      <div style={{ textAlign: 'center', paddingBottom: 16 }}>
        <Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            如意管理系统 · RuyiGinReactAdmin v0.1.0
          </Text>
          <Tag color="blue">Gin + React</Tag>
          <Tag color="gold">国风科技蓝</Tag>
        </Space>
      </div>
    </div>
  )
}
