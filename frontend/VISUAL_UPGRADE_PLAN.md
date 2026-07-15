# 如意国风科技蓝 · 2025 视觉升级方案

> 基于 2025 年现代 Web 后台管理系统设计趋势研究，结合现有「如意国风科技蓝」主题的全面视觉升级方案。
>
> **技术栈：** React + Ant Design 5 + Vite  
> **现有主题：** 主色 #1668DC · 点缀金 #C9A45C · 侧栏深空蓝 #0A1628→#102A4C  
> **布局：** 顶部固定 64px + 左侧固定 220px + 内容区自适应  
> **设计目标：** 美观、大气、现代化、充满科技感

---

## 目录

1. [2025 设计趋势研究总结](#1-2025-设计趋势研究总结)
2. [整体色板优化建议](#2-整体色板优化建议)
3. [Header / Sider / Content 区域升级](#3-header--sider--content-区域升级)
4. [卡片组件现代化样式](#4-卡片组件现代化样式)
5. [柱状图 3D / 渐变升级](#5-柱状图-3d--渐变升级)
6. [微交互建议](#6-微交互建议)
7. [完整 CSS 实现代码片段](#7-完整-css-实现代码片段)

---

## 1. 2025 设计趋势研究总结

### 1.1 Glassmorphism（玻璃拟态）

- **核心特征：** 半透明背景 + `backdrop-filter: blur()` + 细边框 + 多层投影
- **2025 演进：** 从纯装饰性走向功能性——用于区分层级而非单纯炫技。模糊度从早期的 20px 提升到 24-40px，边框使用 `1px solid rgba(255,255,255,0.18)` 模拟玻璃边缘高光
- **性能注意：** `backdrop-filter` 在低端设备有性能损耗，2025 年趋势是仅在关键交互元素（Header、悬浮卡片、模态框）上使用，而非全页面铺满

### 1.2 3D CSS 动画

- **核心特征：** `transform: perspective() rotateX/Y/Z` + `translateZ` 创造空间深度
- **2025 演进：** 从全屏 3D 场景转向微观 3D——卡片倾斜跟随鼠标（`tilt-card`）、按钮按下时的 `translateZ(-4px)` 立体按压感、图表柱体的 3D 侧面渲染
- **关键技术：** `transform-style: preserve-3d` + `perspective` + CSS `@property` 注册自定义角度属性实现 GPU 加速动画

### 1.3 渐变背景

- **核心特征：** 多色渐变 + 径向光晕 + 动态渐变流动
- **2025 演进：** Mesh Gradient（网格渐变）成为主流，通过多个径向渐变叠加创造类极光效果。暗色背景下使用低饱和度荧光渐变（如 `#1668DC → #0A1628 → #1A1A2E`）营造科技氛围
- **动画渐变：** `background-size: 200%` + `animation` 实现渐变缓慢流动，速率 8-15s 为宜

### 1.4 Neumorphism（新拟态）

- **核心特征：** 柔和的双向投影模拟物理凸起/凹陷
- **2025 演进：** 纯 Neumorphism 已退潮，但「软 UI」理念融入主流设计——在浅色卡片上使用同色系 `box-shadow` 双向投影替代硬边框，配合 `inset` 投影做按钮按压态
- **与 Glassmorphism 融合：** 玻璃拟态卡片底部叠加柔和投影，既有通透感又有物理质感

### 1.5 暗色科技风

- **核心特征：** 深色背景 + 荧光点缀 + 网格线 / 粒子动效
- **2025 演进：** 暗色主题不再局限于全局深色，而是局部深色（Sider、Header 渐变深色区）+ 浅色内容区的对比组合。科技感通过微妙的网格纹理（`background-image: linear-gradient` 细线网格）和发光边缘实现
- **色彩趋势：** 暗色区域使用 `#0A1628` 级别的深蓝而非纯黑，配 `rgba` 透明蓝做光晕

### 1.6 微交互

- **核心特征：** hover 反馈、状态过渡、加载动效、焦点引导
- **2025 演进：** 微交互从「有就行」升级到「精确控制」——`transition` 时长统一 0.2-0.4s，缓动函数从 `ease` 走向 `cubic-bezier(0.34, 1.56, 0.64, 1)` 弹性曲线；hover 时增加 `filter: brightness(1.1)` 和微 `translateY(-3px)` 上浮效果
- **滚动揭示：** Intersection Observer + CSS `@keyframes` 实现卡片入场动画（`fade-up`、`scale-in`）

---

## 2. 整体色板优化建议

### 2.1 核心色板

基于现有「如意国风科技蓝」主题，保留品牌色基因，扩展完整的设计令牌系统：

| 令牌 | 现有值 | 优化值 | 用途 |
|------|--------|--------|------|
| `--ruyi-primary` | `#1668DC` | `#1668DC` → `#1A78F0`（微提亮） | 主操作色、链接、选中态 |
| `--ruyi-primary-dark` | — | `#0A4BA0` | 主色按压态、深色渐变终点 |
| `--ruyi-primary-light` | — | `#4D94E8` | 主色渐变中间值、浅色图标 |
| `--ruyi-gold` | `#C9A45C` | `#C9A45C` → `#DDB874`（微提亮） | 国风点缀、重要数据高亮 |
| `--ruyi-gold-dark` | — | `#A8853E` | 金色按压态 |
| `--ruyi-sider-from` | `#0A1628` | `#0A1628` | 侧栏渐变起点（深空蓝） |
| `--ruyi-sider-to` | `#102A4C` | `#0D2138`（微调深） | 侧栏渐变终点 |
| `--ruyi-seal-red` | `#B8332B` | `#B8332B` | 印章红、错误/危险态 |
| `--ruyi-success` | `#52C41A` | `#36C6A5`（改为青绿，更科技） | 成功态 |
| `--ruyi-warning` | `#FAAD14` | `#FAAD14` | 警告态 |
| `--ruyi-content-bg` | `#F0F2F5` | `#EBF0F7`（带蓝调的浅灰） | 内容区背景 |
| `--ruyi-card-bg` | `#FFFFFF` | `rgba(255,255,255,0.85)` | 卡片背景（玻璃态） |

### 2.2 新增科技感令牌

| 令牌 | 值 | 用途 |
|------|-----|------|
| `--ruyi-glow-blue` | `rgba(22,104,220,0.35)` | 主色光晕投影 |
| `--ruyi-glow-gold` | `rgba(201,164,92,0.3)` | 金色光晕投影 |
| `--ruyi-glass-border` | `rgba(255,255,255,0.18)` | 玻璃态边框高光 |
| `--ruyi-glass-blur` | `24px` | 玻璃态模糊半径 |
| `--ruyi-grid-line` | `rgba(22,104,220,0.04)` | 科技感网格线 |
| `--ruyi-shadow-soft` | `0 2px 12px rgba(10,22,40,0.08)` | 柔和投影 |
| `--ruyi-shadow-hover` | `0 8px 30px rgba(22,104,220,0.15)` | 悬浮投影 |
| `--ruyi-radius-base` | `10px` | 基础圆角（从 6→10 更现代） |
| `--ruyi-radius-lg` | `14px` | 大圆角卡片 |
| `--ruyi-easing` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | 弹性缓动 |

### 2.3 色板设计逻辑

```
┌─────────────────────────────────────────────────┐
│  科技蓝主色系 (操作·导航·数据可视化主色)        │
│  #1A78F0 → #1668DC → #0A4BA0                    │
├─────────────────────────────────────────────────┤
│  国风金点缀系 (高亮·品牌·装饰)                   │
│  #DDB874 → #C9A45C → #A8853E                    │
├─────────────────────────────────────────────────┤
│  深空蓝背景系 (Sider·Header渐变·暗色场景)        │
│  #0A1628 → #0D2138 → #102A4C                    │
├─────────────────────────────────────────────────┤
│  功能语义色                                      │
│  成功 #36C6A5  警告 #FAAD14  错误 #B8332B       │
├─────────────────────────────────────────────────┤
│  玻璃态中性色                                    │
│  rgba(255,255,255,0.85) + blur(24px)            │
└─────────────────────────────────────────────────┘
```

### 2.4 themeConfig.ts 更新建议

```typescript
export const ruyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1668DC',
    colorInfo: '#1668DC',
    colorSuccess: '#36C6A5',   // 青绿更科技
    colorWarning: '#FAAD14',
    colorError: '#B8332B',
    colorLink: '#1668DC',
    colorTextBase: '#1F2937',
    borderRadius: 10,            // 6→10 更现代圆润
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontSize: 14,
    colorBgLayout: '#EBF0F7',    // 带蓝调的浅灰
  },
  components: {
    Layout: {
      headerBg: 'transparent',    // 让 CSS 玻璃态生效
      headerHeight: 64,
      headerPadding: '0 20px',
      bodyBg: '#EBF0F7',
      siderBg: 'transparent',
    },
    Menu: {
      itemBg: 'transparent',
      itemColor: 'rgba(255,255,255,0.65)',
      itemHoverBg: 'rgba(26,120,240,0.18)',   // 提亮 hover
      itemHoverColor: '#FFFFFF',
      itemSelectedBg: 'linear-gradient(90deg, rgba(22,104,220,0.3), rgba(22,104,220,0.08))',
      itemSelectedColor: '#FFFFFF',
      darkItemBg: 'transparent',
      darkItemColor: 'rgba(255,255,255,0.65)',
    },
    Card: {
      borderRadiusLG: 14,
    },
  },
}
```

---

## 3. Header / Sider / Content 区域升级

### 3.1 Header — 玻璃拟态浮顶

**改进点：**
- 从纯白 `#FFFFFF` 升级为半透明玻璃态 `rgba(255,255,255,0.75) + backdrop-filter: blur(20px)`
- 底部边框升级为渐变发光线 `linear-gradient(90deg, transparent, rgba(22,104,220,0.3), rgba(201,164,92,0.2), transparent)`
- 阴影从硬投影改为柔和扩散投影
- Logo 符号增加微光晕动画
- 背景叠加极淡的科技网格纹理

**视觉效果：**
```
┌─────────────────────────────────────────────────────────┐
│  ░░░ rgba(255,255,255,0.75) + blur(20px)  ░░░          │
│  ┌──┐  瑞  如意管理系统         🔔  ▓▓ 👤 用户名 ▾    │
│  └──┘  ↑微光晕动画                                      │
│ ════════════ 渐变发光底线 ═════════════════════════════ │
└─────────────────────────────────────────────────────────┘
         box-shadow: 0 2px 20px rgba(10,22,40,0.06)
```

### 3.2 Sider — 暗色科技风深空渐变

**改进点：**
- 保留深空蓝渐变 `#0A1628 → #0D2138`，增加径向光斑叠加
- 右侧装饰线升级为双色渐变光带 + 缓慢呼吸动画
- 菜单项选中态增加左侧金色光条指示器（3D 凸出感）
- 底部叠加微弱网格纹理增强科技感
- 顶部增加暗色径向高光，模拟顶光照射

**视觉效果：**
```
┌──────────────────┐
│ ··径向顶光····    │ ← radial-gradient 顶部光斑
│                  │
│  📊 数据总览     │← 选中态: 左侧金色光条 + 蓝色背景光晕
│  👥 用户管理     │
│  📦 商品管理     │
│  📈 订单管理     │
│  ⚙️ 系统设置     │
│                  │
│ ···网格纹理···   │ ← 极淡 linear-gradient 网格
│ ║ ← 右侧呼吸光带  │
└──────────────────┘
```

### 3.3 Content — 渐变背景 + 微网格

**改进点：**
- 背景从纯色 `#F0F2F5` 升级为带蓝调渐变 `linear-gradient(160deg, #EBF0F7 0%, #E2E8F2 100%)`
- 叠加极淡科技网格 `background-image: linear-gradient(rgba(22,104,220,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(22,104,220,0.03) 1px, transparent 1px)` + `background-size: 40px 40px`
- 滚动条升级为发光蓝渐变样式
- 内容入场增加 fade-up 渐现动画

---

## 4. 卡片组件现代化样式

### 4.1 通用卡片 — 毛玻璃 + 微光晕 + 悬浮动画

**改进点：**
- 背景：`rgba(255,255,255,0.85) + backdrop-filter: blur(12px)`
- 边框：`1px solid rgba(255,255,255,0.6)` 高光边
- 圆角：`14px`（从 8px 升级）
- 投影：默认柔和投影，hover 升级为蓝光晕投影
- hover 动画：`translateY(-4px) + scale(1.01)` + 投影扩散
- 过渡：`all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)` 弹性缓动
- 顶部增加 1px 渐变高光线

### 4.2 统计卡片 — 光晕图标 + 数值脉冲

**改进点：**
- 图标容器增加内发光 `box-shadow: inset 0 0 20px rgba(22,104,220,0.1)`
- hover 时图标容器放大 `scale(1.1)` + 外发光
- 数值字重加粗到 800，hover 时微脉冲
- 卡片左侧增加 4px 彩色光条（不同统计不同色）

### 4.3 欢迎横幅 — 动态渐变 + 粒子光斑

**改进点：**
- 渐变升级为动态流动 `background-size: 200% + animation: gradientFlow 8s`
- 增加多个径向光斑（蓝色 + 金色）模拟极光效果
- 「如意」纹章增加金色微光呼吸动画
- 底部增加半透明遮罩渐变

---

## 5. 柱状图 3D / 渐变升级

### 5.1 3D 柱体渲染

**改进点：**
- 柱体从扁平 `border-radius: 3px` 升级为 3D 立方体
- 使用 `::before`（左侧面）+ `::after`（顶面）伪元素模拟 3D 侧面
- 正面：渐变 `linear-gradient(180deg, #1A78F0, #0A4BA0)`
- 顶面：`linear-gradient(180deg, #4D94E8, #1668DC)` + `transform: skewX(-45deg)`
- 侧面：`linear-gradient(90deg, #0A4BA0, #083880)` + `transform: skewY(-45deg)`

### 5.2 渐变发光

**改进点：**
- 访问量柱体：`linear-gradient(180deg, #4D94E8 0%, #1668DC 50%, #0A4BA0 100%)`
- 订单柱体：`linear-gradient(180deg, #E0BC75 0%, #C9A45C 50%, #A8853E 100%)`
- 柱体底部增加发光投影 `box-shadow: 0 0 12px rgba(22,104,220,0.4)`
- hover 时柱体提亮 `filter: brightness(1.25)` + 发光增强

### 5.3 入场动画

**改进点：**
- 柱体从底部生长 `@keyframes barGrow { from { height: 0; opacity: 0 } to { height: var(--h); opacity: 1 } }`
- 每根柱子延迟 `animation-delay: calc(var(--i) * 0.06s)` 实现从左到右依次生长

### 5.4 3D 柱状图结构示意

```
         ┌─────┐ ← 顶面 (skewX -45°·亮色)
         │     │
    ┌────┤     ├────┐
    │侧面 │  正面  │ ← 正面渐变 + 发光
    │(暗)│       │
    │    │       │
    │    │       │
    └────┴───────┴────┘
    ═══════════════════ ← 基准线发光
         7月14日
```

---

## 6. 微交互建议

### 6.1 全局微交互规范

| 元素 | 交互 | 效果 | 时长 | 缓动 |
|------|------|------|------|------|
| 卡片 | hover | `translateY(-4px) scale(1.01)` + 蓝光晕投影 | 0.35s | 弹性 |
| 统计卡片 | hover | 图标 `scale(1.1)` + 外发光 | 0.3s | ease-out |
| 按钮 | hover | `brightness(1.1)` + `translateY(-1px)` | 0.2s | ease |
| 按钮 | active | `translateY(0) scale(0.98)` 按压感 | 0.1s | ease |
| 菜单项 | hover | 背景渐变 + `padding-left +4px` 右移 | 0.25s | ease-out |
| 菜单项 | selected | 左侧光条 `scaleY(0→1)` 弹出 + 光晕 | 0.3s | 弹性 |
| 柱状图 | hover | `brightness(1.25)` + 发光增强 + `scale(1.05)` | 0.2s | ease |
| 快捷入口 | hover | `translateY(-3px)` + 图标旋转 `rotate(5deg)` | 0.25s | 弹性 |
| 用户头像 | hover | 投影扩散 + `brightness(1.1)` | 0.2s | ease |
| Logo 符号 | 持续 | 光晕呼吸 `opacity 0.4→0.8→0.4` | 3s | ease-in-out |
| 侧栏光带 | 持续 | 呼吸 `opacity 0.3→0.6→0.3` | 4s | ease-in-out |

### 6.2 滚动揭示动画

```javascript
// 使用 Intersection Observer 实现卡片入场
// 在组件挂载时注册观察器
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible')
    }
  })
}, { threshold: 0.1 })

// 给每个卡片添加 .reveal 类
// CSS: .reveal { opacity: 0; transform: translateY(20px); transition: all 0.6s }
// CSS: .reveal-visible { opacity: 1; transform: translateY(0) }
```

### 6.3 鼠标跟随光效（可选高级效果）

```javascript
// 卡片 hover 时，根据鼠标位置渲染径向光斑
const onMouseMove = (e, card) => {
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  card.style.setProperty('--mouse-x', `${x}px`)
  card.style.setProperty('--mouse-y', `${y}px`)
}
```

```css
/* CSS 中使用 */
.ruyi-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    300px circle at var(--mouse-x) var(--mouse-y),
    rgba(22, 104, 220, 0.08),
    transparent 40%
  );
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}
.ruyi-card:hover::before {
  opacity: 1;
}
```

---

## 7. 完整 CSS 实现代码片段

### 7.1 CSS 变量定义（建议放入全局样式或 :root）

```css
:root {
  /* ===== 科技蓝主色系 ===== */
  --ruyi-primary: #1668DC;
  --ruyi-primary-light: #1A78F0;
  --ruyi-primary-lighter: #4D94E8;
  --ruyi-primary-dark: #0A4BA0;
  --ruyi-primary-darker: #083880;

  /* ===== 国风金点缀系 ===== */
  --ruyi-gold: #C9A45C;
  --ruyi-gold-light: #DDB874;
  --ruyi-gold-dark: #A8853E;

  /* ===== 深空蓝背景系 ===== */
  --ruyi-sider-from: #0A1628;
  --ruyi-sider-mid: #0D2138;
  --ruyi-sider-to: #102A4C;

  /* ===== 功能语义色 ===== */
  --ruyi-success: #36C6A5;
  --ruyi-warning: #FAAD14;
  --ruyi-error: #B8332B;

  /* ===== 中性色 ===== */
  --ruyi-content-bg: #EBF0F7;
  --ruyi-content-bg-deep: #E2E8F2;
  --ruyi-card-bg: rgba(255, 255, 255, 0.82);
  --ruyi-text-primary: #1F2937;
  --ruyi-text-secondary: #6B7280;

  /* ===== 玻璃态令牌 ===== */
  --ruyi-glass-border: rgba(255, 255, 255, 0.6);
  --ruyi-glass-border-dark: rgba(255, 255, 255, 0.12);
  --ruyi-glass-blur: 20px;

  /* ===== 光晕投影令牌 ===== */
  --ruyi-glow-blue: rgba(22, 104, 220, 0.35);
  --ruyi-glow-gold: rgba(201, 164, 92, 0.3);
  --ruyi-glow-blue-soft: rgba(22, 104, 220, 0.12);
  --ruyi-shadow-soft: 0 2px 12px rgba(10, 22, 40, 0.06);
  --ruyi-shadow-card: 0 4px 24px rgba(10, 22, 40, 0.08);
  --ruyi-shadow-hover: 0 12px 40px rgba(22, 104, 220, 0.15);
  --ruyi-shadow-sider: -4px 0 24px rgba(10, 22, 40, 0.15);

  /* ===== 圆角令牌 ===== */
  --ruyi-radius-base: 10px;
  --ruyi-radius-lg: 14px;
  --ruyi-radius-xl: 18px;

  /* ===== 缓动令牌 ===== */
  --ruyi-easing: cubic-bezier(0.34, 1.56, 0.64, 1);   /* 弹性 */
  --ruyi-easing-smooth: cubic-bezier(0.4, 0, 0.2, 1);  /* 平滑 */
  --ruyi-easing-out: cubic-bezier(0.0, 0, 0.2, 1);     /* 减速 */
}
```

### 7.2 BasicLayout.css — 布局升级

```css
/* ========================================
   如意 · 国风科技蓝 升级版布局样式
   核心：玻璃拟态 + 暗色科技 + 渐变网格
   ======================================== */

.ruyi-layout {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* ========== 顶部 Header — 玻璃拟态浮顶 ========== */
.ruyi-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px !important;
  height: 64px;
  line-height: 64px;

  /* ★ 玻璃拟态：半透明 + 模糊 */
  background: rgba(255, 255, 255, 0.72) !important;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);

  /* ★ 渐变发光底线替代硬边框 */
  border-bottom: none !important;
  box-shadow:
    0 1px 0 rgba(22, 104, 220, 0.12),           /* 顶部高光线 */
    0 2px 20px rgba(10, 22, 40, 0.06);           /* 柔和扩散投影 */

  flex-shrink: 0;
  z-index: 100;
  position: relative;
}

/* ★ Header 底部渐变发光线 */
.ruyi-header::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(22, 104, 220, 0.35) 30%,
    rgba(201, 164, 92, 0.25) 70%,
    transparent 100%
  );
  pointer-events: none;
}

.ruyi-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.ruyi-collapse-btn {
  font-size: 18px !important;
  transition: all 0.3s var(--ruyi-easing) !important;
}

.ruyi-collapse-btn:hover {
  background: var(--ruyi-glow-blue-soft) !important;
  transform: scale(1.1);
}

/* ★ Logo 符号 — 微光晕呼吸动画 */
.ruyi-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  user-select: none;
}

.ruyi-logo-symbol {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #1A78F0 0%, #0A4BA0 100%);
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  font-family: "STKaiti", "KaiTi", serif;
  box-shadow:
    0 2px 12px rgba(22, 104, 220, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  animation: logoGlow 3s ease-in-out infinite;
}

@keyframes logoGlow {
  0%, 100% {
    box-shadow:
      0 2px 12px rgba(22, 104, 220, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.25);
  }
  50% {
    box-shadow:
      0 2px 20px rgba(22, 104, 220, 0.6),
      0 0 30px rgba(22, 104, 220, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }
}

.ruyi-logo-text {
  font-size: 18px;
  font-weight: 600;
  background: linear-gradient(135deg, #1F2937, #1668DC);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
  white-space: nowrap;
}

.ruyi-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ruyi-header-right .ant-btn {
  transition: all 0.25s var(--ruyi-easing) !important;
}

.ruyi-header-right .ant-btn:hover {
  background: var(--ruyi-glow-blue-soft) !important;
  transform: translateY(-1px);
  color: var(--ruyi-primary) !important;
}

.ruyi-user-dropdown {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 10px;
  border-radius: var(--ruyi-radius-base);
  border: 1px solid transparent;
  transition: all 0.25s var(--ruyi-easing);
}

.ruyi-user-dropdown:hover {
  background: rgba(22, 104, 220, 0.08);
  border-color: rgba(22, 104, 220, 0.15);
  box-shadow: 0 2px 12px rgba(22, 104, 220, 0.12);
}

.ruyi-username {
  font-size: 14px;
  color: #4B5563;
  white-space: nowrap;
}

/* ========== 主体区域 ========== */
.ruyi-body {
  flex: 1;
  overflow: hidden;
  display: flex;
}

/* ========== 左侧 Sider — 暗色科技风 ========== */
.ruyi-sider {
  position: relative;
  background:
    /* ★ 径向顶光 */
    radial-gradient(ellipse at top, rgba(22, 104, 220, 0.1) 0%, transparent 60%),
    /* ★ 主渐变 */
    linear-gradient(180deg, #0A1628 0%, #0D2138 50%, #102A4C 100%) !important;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: var(--ruyi-shadow-sider);
}

/* ★ 科技网格纹理叠加 */
.ruyi-sider::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(22, 104, 220, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(22, 104, 220, 0.04) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
  z-index: 0;
}

/* ★ 右侧呼吸光带 */
.ruyi-sider-deco {
  position: absolute;
  top: 0;
  right: 0;
  width: 2px;
  height: 100%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(22, 104, 220, 0.5) 30%,
    rgba(201, 164, 92, 0.3) 70%,
    transparent 100%
  );
  animation: siderBreath 4s ease-in-out infinite;
  z-index: 1;
}

@keyframes siderBreath {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
}

.ruyi-menu {
  background: transparent !important;
  border-inline-end: none !important;
  padding-top: 8px;
  position: relative;
  z-index: 2;
}

/* ★ 菜单项 hover 微交互 */
.ruyi-menu .ant-menu-item {
  transition: all 0.25s var(--ruyi-easing-smooth) !important;
  border-radius: 8px !important;
  margin: 2px 8px !important;
  width: calc(100% - 16px) !important;
}

.ruyi-menu .ant-menu-item:hover {
  padding-left: 28px !important;  /* 右移效果 */
  background: rgba(26, 120, 240, 0.18) !important;
}

/* ★ 选中态 — 左侧金色光条 + 蓝光晕 */
.ruyi-menu .ant-menu-item-selected {
  background: linear-gradient(
    90deg,
    rgba(22, 104, 220, 0.3) 0%,
    rgba(22, 104, 220, 0.08) 100%
  ) !important;
  box-shadow:
    inset 0 0 20px rgba(22, 104, 220, 0.15),
    0 0 16px rgba(22, 104, 220, 0.15);
  position: relative;
}

.ruyi-menu .ant-menu-item-selected::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 60%;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, #DDB874, #C9A45C);
  box-shadow: 0 0 8px rgba(201, 164, 92, 0.6);
  animation: menuIndicator 0.3s var(--ruyi-easing);
}

@keyframes menuIndicator {
  from { height: 0; opacity: 0; }
  to { height: 60%; opacity: 1; }
}

/* ========== 内容区 — 渐变 + 网格 ========== */
.ruyi-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;

  /* ★ 带蓝调的渐变背景 */
  background: linear-gradient(160deg, #EBF0F7 0%, #E2E8F2 100%);

  /* ★ 科技网格纹理 */
  background-image:
    linear-gradient(rgba(22, 104, 220, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(22, 104, 220, 0.03) 1px, transparent 1px),
    linear-gradient(160deg, #EBF0F7 0%, #E2E8F2 100%);
  background-size: 40px 40px, 40px 40px, 100% 100%;

  padding: 16px;
}

/* ★ 滚动条美化 — 发光蓝渐变 */
.ruyi-content::-webkit-scrollbar {
  width: 7px;
}

.ruyi-content::-webkit-scrollbar-track {
  background: transparent;
}

.ruyi-content::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #4D94E8, #1668DC);
  border-radius: 4px;
  box-shadow: 0 0 6px rgba(22, 104, 220, 0.3);
}

.ruyi-content::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #1668DC, #0A4BA0);
  box-shadow: 0 0 10px rgba(22, 104, 220, 0.5);
}

/* ========== 通用卡片升级 ========== */
.ruyi-card {
  position: relative;
  border-radius: var(--ruyi-radius-lg) !important;
  border: 1px solid var(--ruyi-glass-border) !important;
  background: var(--ruyi-card-bg) !important;
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
  box-shadow: var(--ruyi-shadow-card);
  transition: all 0.35s var(--ruyi-easing);
  overflow: hidden;
}

/* ★ 卡片顶部高光线 */
.ruyi-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(22, 104, 220, 0.2) 50%,
    transparent 100%
  );
  pointer-events: none;
}

/* ★ 鼠标跟随光斑 */
.ruyi-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    rgba(22, 104, 220, 0.06),
    transparent 40%
  );
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

.ruyi-card:hover {
  transform: translateY(-4px) scale(1.005);
  box-shadow: var(--ruyi-shadow-hover);
  border-color: rgba(22, 104, 220, 0.2) !important;
}

.ruyi-card:hover::after {
  opacity: 1;
}
```

### 7.3 Dashboard.css — 仪表盘升级

```css
/* ===== Dashboard 升级版样式 ===== */

.dashboard-wrapper {
  max-width: 1400px;
  margin: 0 auto;
}

/* ========== 欢迎横幅 — 动态渐变 + 极光光斑 ========== */
.welcome-banner {
  background:
    /* ★ 金色径向光斑 */
    radial-gradient(ellipse at 85% 20%, rgba(201, 164, 92, 0.2) 0%, transparent 50%),
    /* ★ 蓝色径向光斑 */
    radial-gradient(ellipse at 15% 80%, rgba(77, 148, 232, 0.25) 0%, transparent 50%),
    /* ★ 主渐变流动 */
    linear-gradient(135deg, #0A1628 0%, #0A4BA0 30%, #1668DC 65%, #1A78F0 100%) !important;
  background-size: 100% 100%, 100% 100%, 200% 200% !important;
  border-radius: var(--ruyi-radius-xl) !important;
  overflow: hidden;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  box-shadow:
    0 8px 32px rgba(10, 22, 40, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  animation: gradientFlow 8s ease infinite;
}

@keyframes gradientFlow {
  0% { background-position: 0% 0%, 0% 0%, 0% 50%; }
  50% { background-position: 0% 0%, 0% 0%, 100% 50%; }
  100% { background-position: 0% 0%, 0% 0%, 0% 50%; }
}

/* ★ 装饰光圈 */
.welcome-banner::before {
  content: '';
  position: absolute;
  top: -30%;
  right: -5%;
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(201, 164, 92, 0.18), transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.1); opacity: 1; }
}

.welcome-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 1;
}

/* ★ 如意纹章 — 金色光晕呼吸 */
.welcome-emblem {
  font-family: "STKaiti", "KaiTi", serif;
  font-size: 42px;
  color: rgba(201, 164, 92, 0.6);
  letter-spacing: 4px;
  user-select: none;
  text-shadow:
    0 0 20px rgba(201, 164, 92, 0.4),
    0 0 40px rgba(201, 164, 92, 0.2);
  animation: emblemGlow 3s ease-in-out infinite;
}

@keyframes emblemGlow {
  0%, 100% {
    text-shadow:
      0 0 20px rgba(201, 164, 92, 0.4),
      0 0 40px rgba(201, 164, 92, 0.2);
  }
  50% {
    text-shadow:
      0 0 30px rgba(201, 164, 92, 0.7),
      0 0 60px rgba(201, 164, 92, 0.4);
  }
}

/* ========== 统计卡片 — 光晕图标 + 左侧色条 ========== */
.stat-card {
  position: relative;
  border-radius: var(--ruyi-radius-lg) !important;
  border: 1px solid var(--ruyi-glass-border) !important;
  background: var(--ruyi-card-bg) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--ruyi-shadow-card);
  transition: all 0.35s var(--ruyi-easing);
  overflow: hidden;
}

/* ★ 顶部高光线 */
.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(22, 104, 220, 0.2), transparent);
}

/* ★ 左侧彩色光条（通过 inline style 设置 --accent 变量） */
.stat-card::after {
  content: '';
  position: absolute;
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--accent, #1668DC);
  box-shadow: 0 0 8px var(--accent-glow, rgba(22, 104, 220, 0.4));
}

.stat-card:hover {
  transform: translateY(-5px) scale(1.01);
  box-shadow: var(--ruyi-shadow-hover);
}

.stat-card:hover .stat-icon-wrap {
  transform: scale(1.1);
  box-shadow: 0 0 24px rgba(22, 104, 220, 0.25);
}

.stat-inner {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* ★ 图标容器 — 内发光 + hover 放大 */
.stat-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  flex-shrink: 0;
  box-shadow: inset 0 0 20px rgba(22, 104, 220, 0.08);
  transition: all 0.35s var(--ruyi-easing);
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-value {
  display: flex;
  align-items: baseline;
  line-height: 1.2;
}

/* ========== 趋势图卡片 ========== */
.trend-card {
  border-radius: var(--ruyi-radius-lg) !important;
  border: 1px solid var(--ruyi-glass-border) !important;
  background: var(--ruyi-card-bg) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--ruyi-shadow-card);
  transition: all 0.35s var(--ruyi-easing);
}

.trend-card:hover {
  box-shadow: var(--ruyi-shadow-hover);
}

/* 两列等高 */
.row-stretch {
  align-items: stretch;
  display: flex;
}

.row-stretch > .ant-col {
  display: flex;
  flex-direction: column;
}

.row-stretch > .ant-col > .ant-card {
  height: 100%;
}

/* ========== 3D 柱状图 ========== */
.bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 220px;
  padding: 16px 0;
  gap: 8px;
  /* ★ 底部发光基准线 */
  border-bottom: 1px solid rgba(22, 104, 220, 0.08);
}

.bar-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 8px;
}

.bar-pair {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 180px;
  width: 100%;
  justify-content: center;
  perspective: 200px; /* ★ 3D 透视 */
}

/* ★ 3D 柱体 */
.bar {
  width: 18px;
  border-radius: 4px 4px 0 0;
  transition: all 0.35s var(--ruyi-easing);
  min-height: 3px;
  position: relative;
  transform-style: preserve-3d;
  cursor: pointer;
  /* ★ 入场从底部生长 */
  animation: barGrow 0.6s var(--ruyi-easing) backwards;
}

@keyframes barGrow {
  from { height: 0 !important; opacity: 0; }
  to { opacity: 1; }
}

/* ★ 柱体顶面 — 3D 效果 */
.bar::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 0;
  right: 0;
  height: 6px;
  border-radius: 4px 4px 0 0;
  transform: rotateX(60deg) translateZ(2px);
}

/* ★ 柱体左侧面 — 深色 3D 效果 */
.bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: -4px;
  bottom: 0;
  width: 4px;
  border-radius: 4px 0 0 0;
  transform: skewY(45deg);
  transform-origin: right top;
}

/* 访问量柱 — 科技蓝渐变 + 3D 侧面 */
.bar-visits {
  background: linear-gradient(180deg, #4D94E8 0%, #1668DC 50%, #0A4BA0 100%);
  box-shadow:
    0 0 12px rgba(22, 104, 220, 0.35),
    inset 0 -4px 8px rgba(10, 22, 40, 0.1);
}

.bar-visits::before {
  background: linear-gradient(180deg, #6DA8F0, #4D94E8);
}

.bar-visits::after {
  background: linear-gradient(180deg, #0A4BA0, #083880);
}

/* 订单柱 — 国风金渐变 + 3D 侧面 */
.bar-orders {
  background: linear-gradient(180deg, #E0BC75 0%, #C9A45C 50%, #A8853E 100%);
  box-shadow:
    0 0 12px rgba(201, 164, 92, 0.35),
    inset 0 -4px 8px rgba(100, 70, 20, 0.1);
}

.bar-orders::before {
  background: linear-gradient(180deg, #EAC988, #E0BC75);
}

.bar-orders::after {
  background: linear-gradient(180deg, #A8853E, #8A6E2E);
}

/* ★ hover 微交互 */
.bar:hover {
  filter: brightness(1.25);
  transform: scale(1.06) translateZ(10px);
  box-shadow:
    0 0 24px rgba(22, 104, 220, 0.5),
    inset 0 -4px 8px rgba(10, 22, 40, 0.1);
}

.bar-orders:hover {
  box-shadow:
    0 0 24px rgba(201, 164, 92, 0.5),
    inset 0 -4px 8px rgba(100, 70, 20, 0.1);
}

/* 图例 */
.chart-legend {
  display: flex;
  gap: 24px;
  justify-content: center;
  padding-top: 10px;
  border-top: 1px solid rgba(22, 104, 220, 0.06);
}

.chart-legend span {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6B7280;
  transition: all 0.2s;
}

.chart-legend span:hover {
  color: #1F2937;
  transform: translateY(-1px);
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  transition: all 0.3s var(--ruyi-easing);
}

.dot-visits {
  background: linear-gradient(135deg, #4D94E8, #1668DC);
  box-shadow: 0 0 8px rgba(22, 104, 220, 0.4);
}

.dot-orders {
  background: linear-gradient(135deg, #E0BC75, #C9A45C);
  box-shadow: 0 0 8px rgba(201, 164, 92, 0.4);
}

.chart-legend span:hover .dot {
  transform: scale(1.3);
}

/* ========== 公告卡片 ========== */
.announce-card {
  border-radius: var(--ruyi-radius-lg) !important;
  border: 1px solid var(--ruyi-glass-border) !important;
  background: var(--ruyi-card-bg) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--ruyi-shadow-card);
  height: 100%;
}

.announce-item {
  padding: 10px 0;
  border-bottom: 1px dashed rgba(22, 104, 220, 0.08);
  transition: all 0.25s var(--ruyi-easing);
  cursor: pointer;
  border-radius: 6px;
  padding-left: 4px;
  padding-right: 4px;
}

.announce-item:hover {
  background: rgba(22, 104, 220, 0.04);
  padding-left: 8px;  /* 右移微交互 */
}

.announce-item:last-child {
  border-bottom: none;
}

.announce-title {
  font-size: 13px;
  color: #374151;
  display: inline-block;
  max-width: calc(100% - 60px);
  vertical-align: middle;
  transition: color 0.2s;
}

.announce-item:hover .announce-title {
  color: #1668DC;
}

.announce-time {
  margin-top: 4px;
  padding-left: 0;
}

/* ========== 快捷入口 ========== */
.shortcut-card {
  border-radius: var(--ruyi-radius-lg) !important;
  border: 1px solid var(--ruyi-glass-border) !important;
  background: var(--ruyi-card-bg) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--ruyi-shadow-card);
}

.shortcut-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 12px;
  border-radius: var(--ruyi-radius-base);
  cursor: pointer;
  transition: all 0.3s var(--ruyi-easing);
  background: rgba(249, 250, 251, 0.6);
  border: 1px solid transparent;
}

.shortcut-item:hover {
  background: rgba(22, 104, 220, 0.06);
  border-color: rgba(22, 104, 220, 0.12);
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(22, 104, 220, 0.1);
}

.shortcut-item:hover .shortcut-icon {
  transform: rotate(5deg) scale(1.15);
  color: #1A78F0 !important;
}

.shortcut-icon {
  font-size: 28px !important;
  color: #1668DC !important;
  transition: all 0.35s var(--ruyi-easing);
}

/* ========== 滚动揭示动画 ========== */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s var(--ruyi-easing);
}

.reveal-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ========== 响应式优化 ========== */
@media (max-width: 768px) {
  .welcome-banner {
    border-radius: var(--ruyi-radius-base) !important;
  }

  .welcome-emblem {
    font-size: 32px;
  }

  .stat-icon-wrap {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }

  .bar {
    width: 14px;
  }
}
```

### 7.4 全局动画与工具类（建议放入 index.css）

```css
/* ===== 全局动画工具类 ===== */

/* 淡入上移 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 缩放淡入 */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 闪光扫过 */
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* 应用动画到页面元素 */
.dashboard-wrapper > * {
  animation: fadeInUp 0.5s var(--ruyi-easing) backwards;
}

/* 阶梯延迟入场 */
.dashboard-wrapper > *:nth-child(1) { animation-delay: 0s; }
.dashboard-wrapper > *:nth-child(2) { animation-delay: 0.08s; }
.dashboard-wrapper > *:nth-child(3) { animation-delay: 0.16s; }
.dashboard-wrapper > *:nth-child(4) { animation-delay: 0.24s; }
.dashboard-wrapper > *:nth-child(5) { animation-delay: 0.32s; }

/* ★ 全局 Antd Table 升级 */
.ant-table {
  background: transparent !important;
  border-radius: var(--ruyi-radius-lg) !important;
  overflow: hidden;
}

.ant-table-thead > tr > th {
  background: rgba(22, 104, 220, 0.04) !important;
  font-weight: 600 !important;
  border-bottom: 2px solid rgba(22, 104, 220, 0.1) !important;
}

.ant-table-tbody > tr {
  transition: all 0.2s var(--ruyi-easing-smooth) !important;
}

.ant-table-tbody > tr:hover > td {
  background: rgba(22, 104, 220, 0.03) !important;
}

/* ★ 全局 Antd Button 升级 */
.ant-btn-primary {
  background: linear-gradient(135deg, #1A78F0, #1668DC) !important;
  border: none !important;
  box-shadow: 0 2px 8px rgba(22, 104, 220, 0.3) !important;
  transition: all 0.3s var(--ruyi-easing) !important;
}

.ant-btn-primary:hover {
  background: linear-gradient(135deg, #2A88FF, #1A78F0) !important;
  box-shadow: 0 4px 16px rgba(22, 104, 220, 0.45) !important;
  transform: translateY(-1px);
}

.ant-btn-primary:active {
  transform: translateY(0) scale(0.98);
}

/* ★ 全局 Antd Tag 升级 */
.ant-tag {
  border-radius: 6px !important;
  border: none !important;
  padding: 1px 10px !important;
  font-size: 12px !important;
}

/* ★ 全局 Antd Modal 升级（玻璃拟态弹窗） */
.ant-modal-content {
  background: rgba(255, 255, 255, 0.92) !important;
  backdrop-filter: blur(24px) saturate(180%) !important;
  -webkit-backdrop-filter: blur(24px) saturate(180%) !important;
  border-radius: var(--ruyi-radius-xl) !important;
  border: 1px solid var(--ruyi-glass-border) !important;
  box-shadow: 0 20px 60px rgba(10, 22, 40, 0.15) !important;
}
```

### 7.5 Dashboard 的柱状图入场延迟（TSX 微调）

在 `Dashboard/index.tsx` 中，给每根柱子设置 CSS 变量实现阶梯入场：

```tsx
// 在 bar 元素中添加 style 属性
<div
  className="bar bar-visits"
  style={{
    height: `${h1}%`,
    animationDelay: `${i * 0.06}s`
  }}
/>
<div
  className="bar bar-orders"
  style={{
    height: `${h2 * 0.7}%`,
    animationDelay: `${i * 0.06 + 0.03}s`
  }}
/>
```

给统计卡片设置左侧光条颜色变量：

```tsx
// 在 stat-card 中添加 style 属性
<Card
  className="stat-card"
  bordered={false}
  style={{
    ['--accent' as string]: item.color,
    ['--accent-glow' as string]: `${item.color}55`,
  }}
>
```

### 7.6 鼠标跟随光效实现（TSX 微调）

在 `BasicLayout.tsx` 或 `Dashboard/index.tsx` 中添加鼠标跟随效果：

```tsx
useEffect(() => {
  const cards = document.querySelectorAll<HTMLElement>('.ruyi-card, .stat-card');
  
  const handleMouseMove = (e: MouseEvent) => {
    const card = e.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  cards.forEach(card => {
    card.addEventListener('mousemove', handleMouseMove);
  });

  return () => {
    cards.forEach(card => {
      card.removeEventListener('mousemove', handleMouseMove);
    });
  };
}, []);
```

---

## 升级效果总结

| 维度 | 升级前 | 升级后 |
|------|--------|--------|
| **Header** | 纯白底 + 硬边框 | 玻璃拟态 + 渐变发光底线 + Logo 呼吸光晕 |
| **Sider** | 静态渐变 | 暗色科技风 + 径向顶光 + 网格纹理 + 呼吸光带 + 金色选中光条 |
| **Content** | 纯灰背景 | 蓝调渐变 + 科技网格 + 发光滚动条 |
| **卡片** | 白底 + 硬阴影 | 毛玻璃 + 高光线 + 鼠标光斑 + 弹性悬浮 |
| **统计卡片** | 扁平图标 | 内发光图标 + 左侧色条 + hover 放大发光 |
| **柱状图** | 扁平渐变柱 | 3D 立体柱体 + 多层渐变 + 发光投影 + 阶梯入场动画 |
| **欢迎横幅** | 静态渐变 | 动态流动渐变 + 双色光斑 + 金色纹章呼吸光晕 |
| **微交互** | 基础 hover | 弹性缓动 + 多维反馈（位移/缩放/发光/右移/旋转） |
| **入场动画** | 无 | 阶梯延迟 fadeInUp + 柱状图依次生长 |
| **圆角** | 6-8px | 10-18px 更现代圆润 |
| **缓动** | ease | cubic-bezier(0.34, 1.56, 0.64, 1) 弹性 |

> **设计理念：** 保留「如意国风科技蓝」的品牌色基因（科技蓝 #1668DC + 国风金 #C9A45C + 深空蓝 #0A1628），通过 glassmorphism 玻璃拟态提升通透感、3D CSS 增强空间深度、动态渐变营造科技氛围、微交互赋予生命力，打造一个美观、大气、现代化、充满科技感的后台管理系统。