import type { ReactNode } from 'react'

export interface StatCardProps {
  title: string
  value: number
  icon?: ReactNode
  color?: string
  suffix?: string
  trend?: number
  trendLabel?: string
  loading?: boolean
  onClick?: () => void
}
