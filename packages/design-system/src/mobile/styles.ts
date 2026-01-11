/**
 * Mobile 平台样式工具（React Native StyleSheet）
 */

import { StyleSheet } from "react-native";
import { colors, typography, spacing, shadows } from "../tokens";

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
      padding: spacing.xl,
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
      fontSize: 36, // 对应 typography.fontSize["4xl"]
      fontWeight: typography.fontWeight.bold.toString(),
      color: colors.text.accent,
      textTransform: "uppercase",
      letterSpacing: 0.05, // 对应 typography.letterSpacing.wider
    },
    subtitle: {
      fontFamily: typography.fontFamily.body,
      fontSize: 18, // 对应 typography.fontSize.lg
      fontWeight: typography.fontWeight.light.toString(),
      color: colors.text.secondary,
      textTransform: "uppercase",
      letterSpacing: 0.025, // 对应 typography.letterSpacing.wide
    },
    body: {
      fontFamily: typography.fontFamily.body,
      fontSize: 16, // 对应 typography.fontSize.base
      color: colors.text.primary,
      lineHeight: 16 * typography.lineHeight.relaxed,
    },
    button: {
      backgroundColor: colors.gold.base,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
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
      fontWeight: typography.fontWeight.semibold.toString(),
      color: colors.text.dark,
      textTransform: "uppercase",
      letterSpacing: 0.025, // 对应 typography.letterSpacing.wide
      textAlign: "center",
    },
    buttonSecondary: {
      backgroundColor: "transparent",
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: colors.border.primary,
    },
    buttonSecondaryText: {
      fontFamily: typography.fontFamily.body,
      fontSize: 16, // 对应 typography.fontSize.base
      fontWeight: typography.fontWeight.semibold.toString(),
      color: colors.text.accent,
      textTransform: "uppercase",
      letterSpacing: 0.025, // 对应 typography.letterSpacing.wide
      textAlign: "center",
    },
  });
}
