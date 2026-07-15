import { createRoot } from 'react-dom/client'
import { ConfigProvider, App as AntdApp } from 'antd'
import { ruyiTheme, antdLocale } from './theme/themeConfig'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <ConfigProvider theme={ruyiTheme} locale={antdLocale}>
    <AntdApp>
      <App />
    </AntdApp>
  </ConfigProvider>
)