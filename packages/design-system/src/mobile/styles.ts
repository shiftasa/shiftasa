/**
 * Mobile 平台样式工具（React Native StyleSheet）
 */

import { StyleSheet, type ViewStyle, type TextStyle } from "react-native";
import { colors, typography, spacing } from "../tokens";

/**
 * 将 rem 值转换为数字（像素值）
 * React Native 使用数字而不是 CSS 字符串
 * 假设 1rem = 16px（标准浏览器默认值）
 */
function remToNumber(rem: string): number {
  const remValue = parseFloat(rem.replace("rem", ""));
  return remValue * 16;
}

/**
 * 创建 Art Deco 风格的样式表
 */
export function createMobileStyles() {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg.primary,
    },
    card: {
      backgroundColor: colors.bg.card,
      borderWidth: 2,
      borderColor: colors.border.primary,
      padding: remToNumber(spacing.xl), // 32px
      borderRadius: 4,
      // React Native 不支持 box-shadow，使用 elevation (Android) 和 shadow (iOS)
      elevation: 8, // Android
      shadowColor: colors.shadow.artDeco,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    title: {
      fontFamily: typography.fontFamily.display,
      fontSize: 36, // 对应 typography.fontSize["4xl"] (2.25rem = 36px)
      fontWeight: "700" as const, // React Native 需要字符串字面量
      color: colors.text.accent,
      textTransform: "uppercase",
      letterSpacing: 0.05, // 对应 typography.letterSpacing.wider
    },
    subtitle: {
      fontFamily: typography.fontFamily.body,
      fontSize: 18, // 对应 typography.fontSize.lg (1.125rem = 18px)
      fontWeight: "300" as const, // React Native 需要字符串字面量
      color: colors.text.secondary,
      textTransform: "uppercase",
      letterSpacing: 0.025, // 对应 typography.letterSpacing.wide
    },
    body: {
      fontFamily: typography.fontFamily.body,
      fontSize: 16, // 对应 typography.fontSize.base (1rem = 16px)
      color: colors.text.primary,
      lineHeight: 16 * typography.lineHeight.relaxed,
    },
    button: {
      backgroundColor: colors.gold.base,
      paddingVertical: remToNumber(spacing.md), // 16px
      paddingHorizontal: remToNumber(spacing.xl), // 32px
      borderRadius: 4,
      borderWidth: 2,
      borderColor: colors.border.primary,
      elevation: 4,
      shadowColor: colors.shadow.artDeco,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
    },
    buttonText: {
      fontFamily: typography.fontFamily.body,
      fontSize: 16, // 对应 typography.fontSize.base
      fontWeight: "600" as const, // React Native 需要字符串字面量
      color: colors.text.dark,
      textTransform: "uppercase",
      letterSpacing: 0.025, // 对应 typography.letterSpacing.wide
      textAlign: "center",
    },
    buttonSecondary: {
      backgroundColor: "transparent",
      paddingVertical: remToNumber(spacing.md), // 16px
      paddingHorizontal: remToNumber(spacing.xl), // 32px
      borderRadius: 4,
      borderWidth: 2,
      borderColor: colors.border.primary,
    },
    buttonSecondaryText: {
      fontFamily: typography.fontFamily.body,
      fontSize: 16, // 对应 typography.fontSize.base
      fontWeight: "600" as const, // React Native 需要字符串字面量
      color: colors.text.accent,
      textTransform: "uppercase",
      letterSpacing: 0.025, // 对应 typography.letterSpacing.wide
      textAlign: "center",
    },
  });
}
