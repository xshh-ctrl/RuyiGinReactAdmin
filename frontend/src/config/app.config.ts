/** 如意通用后台管理系统 · 应用配置 */
export const appConfig = {
  /** 系统标题 */
  title: '如意管理系统',

  /** HTML title 后缀 */
  titleSuffix: ' · 如意',

  /** Logo 文字 */
  logoText: '如意管理系统',

  /** Logo 符号（中文/emoji） */
  logoSymbol: '瑞',

  /** 版权信息 */
  copyright: `© ${new Date().getFullYear()} RuyiGinReactAdmin`,

  /** 系统版本 */
  version: '0.1.0',

  /** 是否显示 GitHub 链接 */
  showGithub: true,

  /** GitHub 仓库地址 */
  githubUrl: 'https://github.com/xshh-ctrl/RuyiGinReactAdmin',

  /** 默认路由（登录后跳转） */
  defaultRoute: '/dashboard',

  /** 登录页路由 */
  loginRoute: '/login',

  /** 侧栏默认展开的菜单 key */
  defaultOpenKeys: ['/system', '/monitor'],

  /** 侧栏宽度（展开/折叠） */
  sider: {
    width: 220,
    collapsedWidth: 64,
  },

  /** 顶部 Header 高度 */
  headerHeight: 64,
} as const

export type AppConfig = typeof appConfig
