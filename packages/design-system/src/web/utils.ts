/**
 * Web 平台样式工具函数
 */

import { colors, typography, spacing, shadows, borders } from "../tokens";

/**
 * 创建 Art Deco 风格的 CSS 对象（用于 styled-components 或内联样式）
 */
export function createArtDecoStyles(variant: "primary" | "secondary" = "primary") {
  const baseStyles = {
    fontFamily: typography.fontFamily.body,
    color: colors.text.primary,
  };

  if (variant === "primary") {
    return {
      ...baseStyles,
      background: `linear-gradient(135deg, ${colors.bg.card} 0%, ${colors.bg.cardSecondary} 100%)`,
      border: `${borders.width.base} solid ${colors.border.primary}`,
      boxShadow: shadows.artDeco,
    };
  }

  return {
    ...baseStyles,
    background: colors.bg.secondary,
    border: `${borders.width.thin} solid ${colors.border.light}`,
    boxShadow: shadows.card,
  };
}

/**
 * 创建按钮样式
 */
export function createButtonStyles(variant: "primary" | "secondary" = "primary") {
  const baseStyles = {
    fontFamily: typography.fontFamily.body,
    fontWeight: typography.fontWeight.semibold,
    textTransform: "uppercase" as const,
    letterSpacing: typography.letterSpacing.wide,
    padding: `${spacing.md} ${spacing.xl}`,
    border: `${borders.width.base} solid ${colors.border.primary}`,
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: shadows.button,
  };

  if (variant === "primary") {
    return {
      ...baseStyles,
      background: `linear-gradient(135deg, ${colors.gold.base} 0%, ${colors.gold.dark} 100%)`,
      color: colors.text.dark,
    };
  }

  return {
    ...baseStyles,
    background: "transparent",
    color: colors.text.accent,
    borderColor: colors.border.primary,
  };
}
