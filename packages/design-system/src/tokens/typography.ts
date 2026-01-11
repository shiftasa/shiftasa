/**
 * 30 年代 Art Deco 风格字体令牌
 */

export const typography = {
  // 字体族
  fontFamily: {
    // 装饰性标题字体 - Playfair Display (Serif)
    display: '"Playfair Display", serif',
    // 正文字体 - Montserrat (Sans-serif)
    body: '"Montserrat", sans-serif',
  },

  // 字体大小
  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
    "6xl": "4.5rem", // 72px
  },

  // 字重
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 900,
  },

  // 行高
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },

  // 字间距
  letterSpacing: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  },
} as const;

// 类型导出
export type TypographyToken = typeof typography;
