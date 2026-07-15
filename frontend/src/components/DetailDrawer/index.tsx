import { Drawer, Descriptions, Empty, Typography } from 'antd'
import type { DetailDrawerProps } from './types'

export default function DetailDrawer({
  items, dataSource, title, ...drawerProps
}: DetailDrawerProps) {
  return (
    <Drawer title={title} width={560} {...drawerProps}>
      {!dataSource ? (
        <Empty description="暂无数据" />
      ) : (
        <Descriptions column={1} bordered size="small">
          {items.map((item) => (
            <Descriptions.Item key={item.label} label={item.label} span={item.span}>
              {item.render
                ? item.render(dataSource[item.label])
                : dataSource[item.label] ?? <Typography.Text type="secondary">-</Typography.Text>
              }
            </Descriptions.Item>
          ))}
        </Descriptions>
      )}
    </Drawer>
  )
}