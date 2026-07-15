import type { ThemeConfig } from 'antd'
import zhCN from 'antd/locale/zh_CN'

/**
 * 如意国风科技蓝 · 2025 升级版主题配置
 * 主色：科技蓝 #1668DC
 * 点缀：国风金 #C9A45C / 印章红 #B8332B
 * 暗色：深空蓝 #0A1628 → #102A4C
 * 辅色：科技青 #06B6D4 / 电光紫 #6366F1
 */
export const ruyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1668DC',
    colorInfo: '#1668DC',
    colorSuccess: '#10B981',
    colorWarning: '#F59E0B',
    colorError: '#B8332B',
    colorLink: '#1668DC',
    colorTextBase: '#1F2937',
    borderRadius: 10,
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontSize: 14,
    colorBgLayout: '#F8FAFC',
  },
  components: {
    Layout: {
      headerBg: 'transparent',
      headerHeight: 64,
      headerPadding: '0 20px',
      bodyBg: '#F8FAFC',
      siderBg: 'transparent',
    },
    Menu: {
      itemBg: 'transparent',
      itemColor: 'rgba(255,255,255,0.65)',
      itemHoverBg: 'rgba(26,120,240,0.18)',
      itemHoverColor: '#FFFFFF',
      itemSelectedBg: 'linear-gradient(90deg, rgba(22,104,220,0.3), rgba(22,104,220,0.08)) transparent',
      itemSelectedColor: '#FFFFFF',
      darkItemBg: 'transparent',
      darkItemColor: 'rgba(255,255,255,0.65)',
    },
    Card: {
      borderRadiusLG: 14,
    },
    Button: {
      controlHeight: 36,
      borderRadius: 8,
    },
  },
}

export const antdLocale = zhCN