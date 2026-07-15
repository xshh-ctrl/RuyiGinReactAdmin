import { Card, Typography } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import CountUp from '@/components/CountUp'
import type { StatCardProps } from './types'
import './style.css'

const { Text } = Typography

export default function StatCard({
  title, value, icon, color = '#1668DC', suffix, trend, trendLabel,
}: StatCardProps) {
  return (
    <Card
      className="ruyi-stat-card"
      bordered={false}
      style={{
        ['--accent' as string]: color,
        ['--accent-glow' as string]: `${color}55`,
      }}
    >
      <div className="ruyi-stat-inner">
        <div className="ruyi-stat-icon-wrap" style={{ background: `${color}15` }}>
          {icon}
        </div>
        <div className="ruyi-stat-info">
          <Text type="secondary" className="ruyi-stat-label">{title}</Text>
          <div className="ruyi-stat-value">
            <CountUp end={value} duration={1600} fontSize={28} color="#1F2937" fontWeight={700} />
            {suffix && <Text type="secondary" className="ruyi-stat-suffix">{suffix}</Text>}
          </div>
          {trend !== undefined && (
            <Text style={{ fontSize: 12, color: trend >= 0 ? '#52C41A' : '#EF4444' }}>
              {trend >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} 较昨日 {Math.abs(trend)}%
              {trendLabel && ` ${trendLabel}`}
            </Text>
          )}
        </div>
      </div>
    </Card>
  )
}
