/**
 * 阴影令牌 - Art Deco 风格
 */

export const shadows = {
  // Art Deco 装饰性阴影
  artDeco: `
    0 4px 20px rgba(212, 175, 55, 0.2),
    0 2px 8px rgba(0, 0, 0, 0.3)
  `,

  // 内阴影
  inner: `inset 0 2px 4px rgba(0, 0, 0, 0.3)`,

  // 悬停阴影
  hover: `
    0 8px 30px rgba(212, 175, 55, 0.5),
    0 4px 15px rgba(0, 0, 0, 0.4)
  `,

  // 发光效果
  glow: `
    0 0 10px rgba(212, 175, 55, 0.5),
    0 0 20px rgba(212, 175, 55, 0.3)
  `,

  // 按钮阴影
  button: `
    0 4px 20px rgba(212, 175, 55, 0.2),
    0 2px 8px rgba(0, 0, 0, 0.3)
  `,

  // 卡片阴影
  card: `
    0 4px 20px rgba(212, 175, 55, 0.2),
    0 2px 8px rgba(0, 0, 0, 0.3)
  `,
} as const;

// 类型导出
export type ShadowToken = typeof shadows;
