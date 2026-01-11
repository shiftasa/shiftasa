# @shiftasa/design-system

30 年代 Art Deco 风格设计系统，用于 Shiftasa 多租户班次管理系统。

## 特性

- 🎨 完整的 Art Deco 设计令牌（颜色、字体、间距、阴影等）
- 🌐 Web 平台支持（CSS 变量和工具函数）
- 📱 Mobile 平台支持（React Native StyleSheet）
- 🎯 类型安全的 TypeScript 定义
- 🔄 跨平台共享设计语言

## 安装

```bash
pnpm add @shiftasa/design-system
```

## 使用

### Web 平台

```typescript
import { colors, typography, createButtonStyles } from "@shiftasa/design-system/web";
import "@shiftasa/design-system/styles/web.css";

// 使用令牌
const buttonStyle = createButtonStyles("primary");
```

### Mobile 平台

```typescript
import { createMobileStyles } from "@shiftasa/design-system/mobile";

const styles = createMobileStyles();
// 使用 styles.card, styles.title 等
```

### 直接使用令牌

```typescript
import { colors, typography, spacing } from "@shiftasa/design-system/tokens";

const myStyle = {
  backgroundColor: colors.bg.primary,
  color: colors.text.accent,
  fontSize: typography.fontSize.xl,
  padding: spacing.lg,
};
```

## 设计令牌

### 颜色

- `colors.bg.*` - 背景色
- `colors.gold.*` - 金色系
- `colors.silver.*` - 银色系
- `colors.text.*` - 文本颜色
- `colors.border.*` - 边框颜色

### 字体

- `typography.fontFamily.display` - 装饰性标题字体
- `typography.fontFamily.body` - 正文字体
- `typography.fontSize.*` - 字体大小
- `typography.fontWeight.*` - 字重

### 间距

- `spacing.xs` 到 `spacing.4xl` - 标准间距值

### 阴影

- `shadows.artDeco` - Art Deco 装饰性阴影
- `shadows.glow` - 发光效果
- `shadows.hover` - 悬停阴影

## 许可证

MIT
