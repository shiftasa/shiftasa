# Shiftasa - 多租户班次管理系统

一个基于 Monorepo 架构的多租户班次管理系统，支持 Web 和 Mobile 平台。

## 技术栈

- **Monorepo**: Turborepo + pnpm workspaces
- **Web**: Next.js 14 (App Router) + TypeScript
- **Mobile**: Expo (React Native) + TypeScript
- **后端**: Supabase (PostgreSQL + Auth + RLS)
- **部署**: Vercel (Web) + EAS (Mobile)
- **设计系统**: 30 年代 Art Deco 风格 (@shiftasa/design-system)

## 项目结构

```
shiftasa/
├── apps/
│   ├── web/              # Next.js Web 应用
│   └── mobile/           # Expo Mobile 应用
├── packages/
│   ├── design-system/    # 30 年代 Art Deco 风格设计系统
│   ├── shared/           # 共享工具函数、常量
│   ├── types/            # TypeScript 类型定义
│   ├── ui/               # 共享 UI 组件
│   └── supabase/         # Supabase 客户端配置
├── turbo.json            # Turborepo 配置
└── package.json          # 根 package.json
```

## 开发指南

### 前置要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
# 启动所有应用
pnpm dev

# 启动特定应用
pnpm --filter web dev
pnpm --filter mobile dev
```

### 构建

```bash
pnpm build
```

### 代码检查

```bash
pnpm lint
pnpm type-check
```

## 多租户架构

- **Web**: 通过子域名识别租户 (tenant1.shiftasa.com)
- **Mobile**: 通过登录后的 tenant_id 识别租户
- **数据隔离**: Supabase Row Level Security (RLS) 基于 tenant_id

## 环境变量

在 `apps/web/.env.local` 和 `apps/mobile/.env.local` 中配置：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 部署

### Web (Vercel)

1. 连接 GitHub 仓库到 Vercel
2. 配置环境变量
3. 配置自定义域名和子域名

### Mobile (EAS)

```bash
cd apps/mobile
eas build
eas submit
```

## 许可证

MIT
