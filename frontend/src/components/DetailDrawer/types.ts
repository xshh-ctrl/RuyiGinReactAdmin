import type { DrawerProps } from 'antd'

export interface DetailItem {
  label: string
  value?: any
  span?: number
  render?: (value: any) => React.ReactNode
}

export interface DetailDrawerProps extends DrawerProps {
  items: DetailItem[]
  dataSource?: Record<string, any>
  title: string
}