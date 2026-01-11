/**
 * 30 年代 Art Deco 风格颜色令牌
 */

export const colors = {
  // 背景色 - 深蓝调
  bg: {
    primary: "#1a1a2e",
    secondary: "#16213e",
    accent: "#0f3460",
    card: "rgba(26, 26, 46, 0.95)",
    cardSecondary: "rgba(15, 52, 96, 0.95)",
  },

  // 装饰色 - 金色和银色
  gold: {
    base: "#d4af37",
    light: "#f4e4bc",
    dark: "#b8860b",
  },

  silver: {
    base: "#c0c0c0",
    light: "#e8e8e8",
    dark: "#808080",
  },

  // 文本颜色
  text: {
    primary: "#f4e4bc",
    secondary: "#c0c0c0",
    accent: "#d4af37",
    dark: "#1a1a2e",
  },

  // 边框颜色
  border: {
    primary: "#d4af37",
    light: "rgba(212, 175, 55, 0.3)",
    dark: "rgba(212, 175, 55, 0.6)",
  },

  // 阴影
  shadow: {
    artDeco: "rgba(212, 175, 55, 0.2)",
    dark: "rgba(0, 0, 0, 0.3)",
    glow: "rgba(212, 175, 55, 0.5)",
  },
} as const;

// 类型导出
export type ColorToken = typeof colors;
