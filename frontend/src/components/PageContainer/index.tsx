import { Typography, Space } from 'antd'
import type { PageContainerProps } from './types'
import './style.css'

const { Title } = Typography

export default function PageContainer({ title, extra, children }: PageContainerProps) {
  return (
    <div className="ruyi-page-container">
      {(title || extra) && (
        <div className="ruyi-page-header">
          {title && <Title level={4} className="ruyi-page-title">{title}</Title>}
          {extra && <Space>{extra}</Space>}
        </div>
      )}
      <div className="ruyi-page-body">{children}</div>
    </div>
  )
}
