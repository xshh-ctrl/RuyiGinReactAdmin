import { createRoot } from 'react-dom/client'
import { ConfigProvider, App as AntdApp } from 'antd'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ruyiTheme, antdLocale } from './theme/themeConfig'
import './index.css'

const root = createRoot(document.getElementById('root')!)

root.render(
  <ConfigProvider theme={ruyiTheme} locale={antdLocale}>
    <AntdApp>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AntdApp>
  </ConfigProvider>
)
