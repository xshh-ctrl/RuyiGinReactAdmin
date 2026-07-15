import type { TableProps } from 'antd'
import type { SearchField } from '../SearchForm/types'

export interface ProTableProps<T = any> {
  request?: (params: any) => Promise<{ rows: T[]; total: number }>
  columns: TableProps<T>['columns']
  searchFields?: SearchField[]
  toolbar?: React.ReactNode
  defaultPageSize?: number
  rowKey?: string
  loading?: boolean
  dataSource?: T[]
  tableProps?: TableProps<T>
}