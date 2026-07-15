# 如意通用后台管理系统 · 改造方案

> 基于三位专家讨论成果，将当前项目重构为可复用的通用管理系统模板

---

## 一、核心改造原则

1. **按功能/业务拆分** —— 不把代码堆到单一文件
2. **四层组件架构**：基础组件 → 业务组件 → 布局组件 → 页面
3. **每个组件独立目录**：`index.tsx` + `style.css` + `types.ts`
4. **通用模块抽离**：请求封装、权限管理、主题配置、Mock 分模块
5. **复制即用**：CLI 脚手架一键初始化新项目

---

## 二、目标目录结构

```
src/
├── api/
│   ├── request/           ← 请求核心（http.ts、error-codes.ts）
│   ├── modules/           ← 按模块拆分的 API
│   │   ├── dashboard.api.ts
│   │   ├── user.api.ts
│   │   ├── auth.api.ts
│   │   └── …
│   └── index.ts
│
├── components/            ← 通用组件（原子 + 分子）
│   ├── ProTable/          ← 高级表格
│   ├── SearchForm/        ← 搜索表单
│   ├── StatCard/          ← 统计卡片（从 Dashboard 抽出）
│   ├── DetailDrawer/      ← 详情抽屉
│   ├── CountUp/           ← 数字滚动（已存在）
│   ├── Ripple/            ← 波纹效果（已存在）
│   ├── AvatarDropdown/    ← 用户下拉
│   ├── BreadcrumbNav/     ← 面包屑导航
│   ├── ThemeSwitch/       ← 主题切换
│   ├── FullScreenButton/  ← 全屏按钮
│   ├── PageContainer/     ← 页面容器
│   ├── ErrorBoundary/     ← 错误边界
│   └── index.ts
│
├── layouts/
│   ├── BasicLayout/       ← 主布局（Header + Sider + Content）
│   └── BlankLayout/       ← 空白布局（登录页等）
│
├── pages/
│   ├── Dashboard/         ← 仪表盘
│   ├── login/             ← 登录
│   ├── system/
│   │   ├── user/          ← 用户管理
│   │   ├── role/          ← 角色管理
│   │   └── menu/          ← 菜单管理
│   └── error/
│       ├── 403.tsx
│       ├── 404.tsx
│       └── 500.tsx
│
├── router/
│   ├── index.ts            ← 路由实例 + 全局守卫
│   ├── routes/
│   │   ├── dashboard.ts
│   │   ├── system.ts
│   │   └── error.ts
│   └── guards/
│       ├── auth.guard.ts
│       └── permission.guard.ts
│
├── hooks/
│   ├── usePermission.ts
│   ├── useTheme.ts
│   └── useDict.ts
│
├── store/                  ← 状态管理（zustand 推荐）
│   ├── app.store.ts
│   ├── auth.store.ts
│   └── permission.store.ts
│
├── mock/
│   ├── index.ts
│   ├── utils/
│   │   ├── response.ts
│   │   └── pagination.ts
│   └── modules/
│       ├── dashboard.mock.ts
│       ├── user.mock.ts
│       └── menu.mock.ts
│
├── styles/
│   ├── variables.css       ← 从 index.css 拆出
│   ├── animations.css
│   ├── scrollbar.css
│   └── index.css
│
├── config/
│   ├── app.config.ts       ← 应用配置
│   └── theme.config.ts     ← 主题色常量
│
├── types/
│   ├── api.d.ts
│   └── global.d.ts
│
├── utils/
│   ├── format.ts
│   ├── tree.ts
│   ├── storage.ts
│   └── index.ts
│
├── App.tsx
└── main.tsx
```

---

## 三、实施路线图（按优先级）

### Phase 1 · 基础架构骨架 ✅ 当前阶段
- [x] 创建 styles/variables.css（从 index.css 拆出 CSS 变量）
- [x] 创建 config/（应用/主题配置）
- [x] 创建 router/ 体系
- [x] 拆分 styles/ 体系
- [x] 拆分 mock/ 为模块
- [ ] 创建 store/ 状态管理

### Phase 2 · 通用组件抽取
- [ ] ProTable（高级表格封装）
- [ ] SearchForm（搜索表单）
- [ ] StatCard（从 Dashboard 抽出）
- [ ] DetailDrawer（详情抽屉）
- [ ] AvatarDropdown（从 BasicLayout 抽出）
- [ ] PageContainer（页面包装容器）

### Phase 3 · 业务标准化
- [ ] 路由权限守卫
- [ ] 按钮权限指令
- [ ] Token 刷新 + 请求重试（request/http.ts）
- [ ] 请求错误码映射

### Phase 4 · 文档 + CLI
- [ ] 组件展示页
- [ ] CLI 脚手架生成器

---

## 四、核心组件接口设计

### ProTable
```tsx
interface ProTableProps<T> {
  request: (params: any) => Promise<{ rows: T[]; total: number }>
  columns: ProColumnType<T>[]
  searchFields?: SearchField[]
  toolbar?: React.ReactNode
  defaultPageSize?: number
  rowKey?: string
}
```

### StatCard
```tsx
interface StatCardProps {
  title: string
  value: number
  icon: React.ReactNode
  color: string
  suffix?: string
  trend?: number
  trendLabel?: string
}
```

### SearchForm
```tsx
interface SearchFormProps {
  fields: SearchField[]
  onSearch: (values: Record<string, any>) => void
  onReset?: () => void
  loading?: boolean
}
```

### AvatarDropdown
```tsx
interface AvatarDropdownProps {
  user: { avatar?: string; nickname: string }
  menus: { key: string; label: string }[]
  onLogout: () => void
}
```

---

## 五、推荐额外依赖

| 用途 | 包名 | 说明 |
|------|------|------|
| 状态管理 | `zustand` | 轻量，比 redux 简洁 10 倍 |
| 工具函数 | `lodash-es` | 按需导入 tree/debounce/cloneDeep |
| 路由 | 已用 react-router-dom@6 |
| 日期 | 已用 dayjs |
| 图标 | 已用 @ant-design/icons |
| 请求 | 已用 axios |
| CSS 方案 | 传统 CSS + CSS 变量（当前方案） |