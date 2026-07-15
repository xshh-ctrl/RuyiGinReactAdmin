import type { FormItemProps } from 'antd'

export interface SearchField extends FormItemProps {
  name: string
  placeholder?: string
  type?: 'input' | 'select' | 'dateRange' | 'date'
  options?: { label: string; value: any }[]
  width?: number
}

export interface SearchFormProps {
  fields: SearchField[]
  onSearch: (values: Record<string, any>) => void
  onReset?: () => void
  loading?: boolean
}