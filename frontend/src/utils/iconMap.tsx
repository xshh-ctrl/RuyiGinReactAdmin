import {
  DashboardOutlined,
  SettingOutlined,
  MonitorOutlined,
  EyeOutlined,
  TeamOutlined,
  ShoppingOutlined,
  ApiOutlined,
  UserOutlined,
  SafetyOutlined,
  MenuOutlined,
  FileTextOutlined,
  BellOutlined,
  LogoutOutlined,
  GithubOutlined,
} from '@ant-design/icons'

const iconMap: Record<string, React.ComponentType<any>> = {
  DashboardOutlined,
  SettingOutlined,
  MonitorOutlined,
  EyeOutlined,
  TeamOutlined,
  ShoppingOutlined,
  ApiOutlined,
  UserOutlined,
  SafetyOutlined,
  MenuOutlined,
  FileTextOutlined,
}

export function getIcon(name: string): React.ComponentType<any> | undefined {
  return iconMap[name]
}

export {
  BellOutlined,
  LogoutOutlined,
  GithubOutlined,
}
