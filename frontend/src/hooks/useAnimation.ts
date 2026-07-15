import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * useCountUp —— 数字滚动 Hook
 * 性能优化：使用 requestAnimationFrame + easeOutCubic，仅更新 state 值
 *
 * @param end      目标终值
 * @param duration 动画时长（ms），默认 1600ms
 * @param start    起始值，默认 0
 * @param decimals 保留小数位，默认 0
 * @returns { value, isAnimating, finishTrigger }
 *   - value: 当前滚动到的数值
 *   - isAnimating: 是否正在动画中
 *   - finishTrigger: 动画完成计数器（每次完成 +1，用于触发终值弹跳 CSS）
 */
export function useCountUp(
  end: number,
  duration: number = 1600,
  start: number = 0,
  decimals: number = 0,
) {
  const [value, setValue] = useState(start)
  const [isAnimating, setIsAnimating] = useState(false)
  const [finishTrigger, setFinishTrigger] = useState(0)
  const rafRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    // 如果起始值 === 终值，无需动画
    if (start === end) {
      setValue(end)
      return
    }

    setIsAnimating(true)
    startTimeRef.current = null

    // easeOutCubic 缓动函数：先快后慢，体感自然
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp
      }
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      // 计算当前值
      const eased = easeOutCubic(progress)
      const current = start + (end - start) * eased
      setValue(parseFloat(current.toFixed(decimals)))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setValue(end)
        setIsAnimating(false)
        setFinishTrigger((prev) => prev + 1)
      }
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end, duration])

  return { value, isAnimating, finishTrigger }
}

/**
 * useStagger —— 交错动画延迟 Hook
 * 为列表项生成 CSS 变量 --ruyi-stagger 的值
 *
 * @param index   当前项索引
 * @param baseDelay 基础延迟（ms），默认 60ms
 * @param maxDelay  最大延迟（ms），默认 600ms（防止列表过长等待太久）
 * @returns CSS 变量字符串，如 '0.12s'
 */
export function useStagger(
  index: number,
  baseDelay: number = 60,
  maxDelay: number = 600,
): string {
  const delay = Math.min(index * baseDelay, maxDelay)
  return `${(delay / 1000).toFixed(2)}s`
}
