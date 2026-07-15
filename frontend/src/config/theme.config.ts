/** 如意国风科技蓝 · 主题色常量 */
export const themeColors = {
  /** 主色 · 科技蓝 */
  primary: '#1668DC',
  primaryHover: '#1A78F0',
  primaryLight: '#4D94E8',
  primaryDark: '#0A4BA0',

  /** 辅色 */
  cyan: '#06B6D4',
  indigo: '#6366F1',

  /** 国风点缀 */
  gold: '#C9A45C',
  goldLight: '#DDB874',
  goldDark: '#A8853E',
  sealRed: '#B8332B',

  /** 状态色 */
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',

  /** 深色侧栏 */
  siderFrom: '#0A1628',
  siderMid: '#0D1E38',
  siderTo: '#102A4C',

  /** 内容区背景 */
  contentBg: '#F8FAFC',
  cardBg: 'rgba(255,255,255,0.82)',
} as const

export type ThemeColors = typeof themeColors
