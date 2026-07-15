import dayjs from 'dayjs'

/** 格式化金额 */
export function formatMoney(amount: number, currency = '¥'): string {
  return `${currency}${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`
}

/** 格式化日期 */
export function formatDate(date: string | number | Date, template = 'YYYY-MM-DD HH:mm:ss'): string {
  return dayjs(date).format(template)
}

/** 格式化文件大小 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

/** 百分比 */
export function formatPercent(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`
}
