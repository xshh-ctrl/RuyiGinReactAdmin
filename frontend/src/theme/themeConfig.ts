import type { ThemeConfig } from 'antd'
import zhCN from 'antd/locale/zh_CN'

/**
 * 如意国风科技蓝 主题配置
 * 主色：科技蓝 #1668DC
 * 点缀：国风金 #C9A45C / 印章红 #B8332B
 * 暗色：深空蓝 #0A1628 → #102A4C
 */
export const ruyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1668DC',
    colorInfo: '#1668DC',
    colorSuccess: '#52C41A',
    colorWarning: '#FAAD14',
    colorError: '#B8332B',
    colorLink: '#1668DC',
    colorTextBase: '#1F2937',
    borderRadius: 6,
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontSize: 14,
    colorBgLayout: '#F0F2F5',
  },
  components: {
    Layout: {
      headerBg: '#FFFFFF',
      headerHeight: 64,
      headerPadding: '0 24px',
      bodyBg: '#F0F2F5',
      siderBg: 'transparent',
    },
    Menu: {
      itemBg: 'transparent',
      itemColor: 'rgba(255,255,255,0.65)',
      itemHoverBg: 'rgba(22,104,220,0.15)',
      itemHoverColor: '#FFFFFF',
      itemSelectedBg: 'rgba(22,104,220,0.25)',
      itemSelectedColor: '#FFFFFF',
      darkItemBg: 'transparent',
      darkItemColor: 'rgba(255,255,255,0.65)',
    },
    Card: {
      borderRadiusLG: 8,
    },
  },
}

export const antdLocale = zhCN
