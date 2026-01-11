/**
 * 边框令牌 - Art Deco 装饰性边框
 */

export const borders = {
  // 边框宽度
  width: {
    thin: "1px",
    base: "2px",
    thick: "3px",
  },

  // 边框样式
  style: {
    solid: "solid",
    dashed: "dashed",
  },

  // 边框半径（Art Deco 通常使用较小的圆角或直角）
  radius: {
    none: "0",
    sm: "2px",
    md: "4px",
    lg: "8px",
  },
} as const;

// 类型导出
export type BorderToken = typeof borders;
