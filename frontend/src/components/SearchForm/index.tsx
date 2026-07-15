import { Form, Row, Col, Button, Input, Select, DatePicker } from 'antd'
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons'
import type { SearchFormProps } from './types'
import './style.css'

const { RangePicker } = DatePicker

export default function SearchForm({ fields, onSearch, onReset, loading }: SearchFormProps) {
  const [form] = Form.useForm()
  const handleFinish = (values: Record<string, any>) => {
    const cleaned = Object.fromEntries(
      Object.entries(values).filter(([, v]) => v !== undefined && v !== null && v !== '')
    )
    onSearch(cleaned)
  }
  return (
    <div className="ruyi-search-form">
      <Form form={form} layout="inline" onFinish={handleFinish}>
        <Row gutter={[16, 16]} style={{ width: '100%' }}>
          {fields.map((field) => (
            <Col key={String(field.name)}>
              <Form.Item name={field.name} label={field.label}>
                {field.type === 'select' ? (
                  <Select allowClear
                    placeholder={field.placeholder || `请选择${field.label}`}
                    options={field.options} style={{ width: field.width || 160 }} />
                ) : field.type === 'dateRange' ? (
                  <RangePicker />
                ) : (
                  <Input allowClear
                    placeholder={field.placeholder || `请输入${field.label}`}
                    style={{ width: field.width || 200 }} />
                )}
              </Form.Item>
            </Col>
          ))}
          <Col>
            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<SearchOutlined />} loading={loading}>搜索</Button>
              <Button icon={<ReloadOutlined />} onClick={() => { form.resetFields(); onReset?.() }}
                style={{ marginLeft: 8 }}>重置</Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  )
}