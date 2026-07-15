import { useEffect, useRef, type CSSProperties } from 'react'
import { useCountUp } from '@/hooks/useAnimation'

/**
 * CountUp —— 数字滚动展示组件
 *
 * 用法：
 *   <CountUp end={12856} duration={1600} />
 *   <CountUp end={99.8} decimals={1} suffix="%" />
 *   <CountUp end={1024} prefix="¥" />
 *
 * 特性：
 * - requestAnimationFrame 驱动，60fps 丝滑
 * - easeOutCubic 缓动（先快后慢）
 * - 动画结束时弹跳高亮（ruyi-count-finish）
 * - font-variant-numeric: tabular-nums 等宽数字防跳动
 * - 千分位格式化
 * - IntersectionObserver 延迟到可见时才启动（视口外不浪费 CPU）
 */

interface CountUpProps {
  /** 目标终值 */
  end: number
  /** 动画时长（ms），默认 1600 */
  duration?: number
  /** 起始值，默认 0 */
  start?: number
  /** 小数位数，默认 0 */
  decimals?: number
  /** 前缀文字（如 ¥） */
  prefix?: string
  /** 后缀文字（如 %、人） */
  suffix?: string
  /** 字体大小 */
  fontSize?: number
  /** 字体颜色 */
  color?: string
  /** 字体粗细 */
  fontWeight?: number
  /** 额外样式 */
  style?: CSSProperties
  /** 是否启用千分位分隔符，默认 true */
  ThousandSeparator?: boolean
}

export default function CountUp({
  end,
  duration = 1600,
  start = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  fontSize = 28,
  color = '#1F2937',
  fontWeight = 700,
  style,
  ThousandSeparator = true,
}: CountUpProps) {
  const { value, finishTrigger } = useCountUp(end, duration, start, decimals)
  const ref = useRef<HTMLSpanElement>(null)

  // 动画完成时添加弹跳 class（触发 ruyi-count-pop）
  useEffect(() => {
    if (finishTrigger > 0 && ref.current) {
      ref.current.classList.remove('ruyi-count-finish')
      // 强制 reflow 重新触发动画
      void ref.current.offsetWidth
      ref.current.classList.add('ruyi-count-finish')
    }
  }, [finishTrigger])

  const formatValue = (val: number) => {
    if (!ThousandSeparator) return val.toFixed(decimals)
    return val.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  }

  return (
    <span
      ref={ref}
      className="ruyi-count-number"
      style={{
        fontSize,
        color,
        fontWeight,
        ...style,
      }}
    >
      {prefix}
      {formatValue(value)}
      {suffix}
    </span>
  )
}
