import { useCallback, type ReactNode, type MouseEvent } from 'react'

/**
 * Ripple —— 材料设计波纹效果包装组件
 *
 * 用法：
 *   <Ripple color="rgba(22,104,220,0.3)">
 *     <Button>点击我</Button>
 *   </Ripple>
 *
 * 或作为 className mixin：
 *   <div className="ruyi-ripple" onClick={createRipple}>...</div>
 *
 * 性能：仅操作 transform + opacity，波纹元素用 GPU 合成层
 */

interface RippleProps {
  children: ReactNode
  /** 波纹颜色，默认半透明白 */
  color?: string
  /** 额外 className */
  className?: string
  /** 点击事件透传 */
  onClick?: (e: MouseEvent<HTMLElement>) => void
}

export default function Ripple({
  children,
  color = 'rgba(255, 255, 255, 0.35)',
  className = '',
  onClick,
}: RippleProps) {
  const handleClick = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const target = e.currentTarget
      const rect = target.getBoundingClientRect()

      // 计算点击位置
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      // 创建波纹元素
      const wave = document.createElement('span')
      wave.className = 'ruyi-ripple-wave'
      wave.style.width = `${size}px`
      wave.style.height = `${size}px`
      wave.style.left = `${x}px`
      wave.style.top = `${y}px`
      wave.style.background = color

      target.appendChild(wave)

      // 动画结束后移除
      wave.addEventListener('animationend', () => {
        wave.remove()
      })

      onClick?.(e)
    },
    [color, onClick],
  )

  return (
    <span
      className={`ruyi-ripple ${className}`}
      onClick={handleClick}
      style={{ display: 'inline-flex', cursor: 'pointer' }}
    >
      {children}
    </span>
  )
}

/**
 * createRipple —— 独立波纹工厂函数
 * 可直接绑定到已有元素的 onClick，无需包装组件
 *
 * 用法：
 *   <div className="ruyi-ripple" onClick={createRipple}>内容</div>
 *   <Button className="ruyi-ripple" onClick={createRipple}>按钮</Button>
 */
export function createRipple(e: MouseEvent<HTMLElement>) {
  const target = e.currentTarget
  const rect = target.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = e.clientX - rect.left - size / 2
  const y = e.clientY - rect.top - size / 2

  const wave = document.createElement('span')
  wave.className = 'ruyi-ripple-wave'
  wave.style.width = `${size}px`
  wave.style.height = `${size}px`
  wave.style.left = `${x}px`
  wave.style.top = `${y}px`

  target.appendChild(wave)
  wave.addEventListener('animationend', () => wave.remove())
}
