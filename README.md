# 🏮 如意通用后台管理系统 · RuyiGinReactAdmin

> **如意如意，万事顺意** — 基于 Gin + React 的全栈通用后台管理系统

![Dashboard 预览](docs/images/dashboard-preview.png)

---

## ✨ 特性

- 🎨 **如意国风科技蓝主题** — 主色 #1668DC，国风金 #C9A45C 点缀，深空蓝侧栏渐变
- 🧩 **组件化架构** — 6 个通用业务组件（StatCard / ProTable / SearchForm / DetailDrawer / AvatarDropdown / PageContainer）
- 🔐 **权限体系** — 按钮级权限（Permission 组件）+ 路由守卫 + Token 自动刷新
- 🧪 **Mock 数据** — 基于 vite-plugin-mock 的分模块 Mock，前后端分离开发
- 📱 **响应式布局** — 顶部固定 64px + 左侧 220px 可折叠 + 内容区自适应
- 🎞️ **微交互动效** — 玻璃拟态、3D 柱状图、数字滚动 CountUp、hover 弹性动画
- 🧠 **共享记忆** — 所有 AI（Hermes / Codex / Claude / Gemini）共享 `D:\2026\memory` 记忆源

---

## 🚀 快速开始

```bash
# 1. 克隆仓库
git clone git@github.com:xshh-ctrl/RuyiGinReactAdmin.git
cd RuyiGinReactAdmin/frontend

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 打开浏览器
# 访问 http://localhost:5173
```

---

## 📁 项目结构

```
RuyiGinReactAdmin/
├── backend/                          # Gin 后端（待开发）
├── frontend/                         # React 前端
│   ├── src/
│   │   ├── api/request/              # 请求封装（Token注入/401刷新/重试）
│   │   ├── components/               # 通用组件
│   │   │   ├── StatCard/             # 统计卡片
│   │   │   ├── ProTable/             # 高级表格+搜索+分页
│   │   │   ├── SearchForm/           # 搜索表单
│   │   │   ├── DetailDrawer/         # 详情抽屉
│   │   │   ├── PageContainer/        # 页面容器
│   │   │   ├── AvatarDropdown/       # 用户下拉
│   │   │   ├── CountUp/              # 数字滚动
│   │   │   └── Ripple/               # 波纹效果
│   │   ├── config/                   # 应用配置
│   │   ├── directives/               # 权限组件
│   │   ├── hooks/                    # 全局 Hooks
│   │   ├── layouts/                  # 布局组件
│   │   ├── mock/modules/             # 分模块 Mock 数据
│   │   ├── pages/                    # 页面
│   │   │   ├── Dashboard/            # 仪表盘
│   │   │   └── ComponentDemo/        # 组件展示页
│   │   ├── router/                   # 路由 + 守卫
│   │   ├── store/                    # zustand 状态管理
│   │   ├── styles/                   # CSS 变量系统
│   │   └── utils/                    # 工具函数
│   └── scripts/                      # CLI 脚手架
├── docs/images/                      # 文档图片
├── README.md
└── .gitignore
```

---

## 🧩 组件一览

| 组件 | 说明 | 使用 |
|------|------|------|
| **StatCard** | 统计卡片，带色条 + CountUp 数字滚动 | `<StatCard title="访问量" value={8846} color="#1668DC" />` |
| **ProTable** | 高级表格，内置搜索/分页/loading | `<ProTable columns={...} searchFields={...} />` |
| **SearchForm** | 搜索表单，支持 input/select/dateRange | `<SearchForm fields={...} onSearch={...} />` |
| **DetailDrawer** | 详情抽屉 | `<DetailDrawer items={...} dataSource={...} />` |
| **PageContainer** | 页面容器，标题 + 内容包装 | `<PageContainer title="页面标题">...</PageContainer>` |
| **AvatarDropdown** | 用户头像下拉菜单 | `<AvatarDropdown user={...} onLogout={...} />` |
| **Permission** | 按钮级权限控制 | `<Permission code="system:user:add"><Button>新增</Button></Permission>` |

---

## 🛠️ 技术栈

| 前端 | 工具 |
|------|------|
| React 18 + TypeScript | Vite 6 |
| Ant Design 5 | zustand |
| react-router-dom 6 | axios |
| dayjs | mockjs |
| CSS 变量 + 传统 CSS | vite-plugin-mock |

---

## 📋 开发路线

- [x] **Phase 1** — 基础骨架（样式/config/router/store/工具函数）
- [x] **Phase 2** — 通用组件（StatCard/ProTable/SearchForm/DetailDrawer/AvatarDropdown）
- [x] **Phase 3** — 业务标准化（权限/Token刷新/路由守卫）
- [x] **Phase 4** — 文档 & CLI 脚手架
- [ ] **Phase 5** — Gin 后端开发
- [ ] **Phase 6** — 代码生成器 / 数据字典 / 部门岗位

---

## 👤 用户

- Sz — 如意的主人

---

## 📄 License

MIT