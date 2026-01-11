# 贡献指南

## 开发环境设置

1. 确保已安装 Node.js >= 18.0.0 和 pnpm >= 8.0.0
2. 克隆仓库
3. 安装依赖：`pnpm install`
4. 配置环境变量（参考各应用的 `.env.example`）
5. 启动开发服务器：`pnpm dev`

## 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 提交前运行 `pnpm lint` 和 `pnpm type-check`

## 提交规范

使用语义化提交信息：
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

## 多租户开发注意事项

- 所有数据库操作必须包含 `tenant_id`
- 使用 Supabase RLS 策略确保数据隔离
- Web 应用通过子域名识别租户
- Mobile 应用通过登录后的 `tenant_id` 识别租户
