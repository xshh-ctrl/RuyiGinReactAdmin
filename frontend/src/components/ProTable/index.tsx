import { useState, useCallback } from 'react'
import { Table, Card } from 'antd'
import SearchForm from '@/components/SearchForm'
import type { ProTableProps } from './types'
import './style.css'

export default function ProTable<T extends Record<string, any>>({
  request, columns, searchFields, toolbar, defaultPageSize = 20,
  rowKey = 'id', loading: externalLoading, dataSource: externalData, tableProps,
}: ProTableProps<T>) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<T[]>(externalData || [])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(defaultPageSize)
  const [filters, setFilters] = useState<Record<string, any>>({})

  const fetchData = useCallback(async (params?: any) => {
    if (!request) return
    setLoading(true)
    try {
      const res = await request({ page, pageSize, ...filters, ...params })
      setData(res.rows)
      setTotal(res.total)
    } finally { setLoading(false) }
  }, [request, page, pageSize, filters])

  const handleSearch = (values: Record<string, any>) => {
    setFilters(values)
    setPage(1)
    fetchData({ ...values, page: 1, pageSize })
  }

  const handleReset = () => {
    setFilters({})
    setPage(1)
    fetchData({ page: 1, pageSize })
  }

  const handlePaginationChange = (p: number, ps: number) => {
    setPage(p); setPageSize(ps)
    fetchData({ page: p, pageSize: ps, ...filters })
  }

  return (
    <Card className="ruyi-pro-table" bordered={false}>
      {searchFields && (
        <SearchForm fields={searchFields} onSearch={handleSearch} onReset={handleReset} loading={loading} />
      )}
      {toolbar && <div className="ruyi-pro-table-toolbar">{toolbar}</div>}
      <Table<T>
        rowKey={rowKey}
        columns={columns}
        dataSource={externalData || data}
        loading={externalLoading || loading}
        pagination={{
          current: page,
          pageSize, total,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: handlePaginationChange,
        }}
        {...tableProps}
      />
    </Card>
  )
}