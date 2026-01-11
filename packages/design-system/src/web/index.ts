/**
 * Web 平台设计系统导出
 */

// 导出令牌
export * from "../tokens";

// 导出工具函数
export { createArtDecoStyles, createButtonStyles } from "./utils";

// 注意：CSS 文件应该通过 package.json exports 直接导入
// 例如：import "@shiftasa/design-system/styles/web.css"
