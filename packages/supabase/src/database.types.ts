/**
 * Supabase 数据库类型定义
 * 使用 `pnpm --filter @shiftasa/supabase generate-types` 生成
 * 
 * 注意：这是一个占位文件，实际类型需要通过 Supabase CLI 生成
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      // 表类型定义将在这里生成
    };
    Views: {
      // 视图类型定义将在这里生成
    };
    Functions: {
      // 函数类型定义将在这里生成
    };
    Enums: {
      // 枚举类型定义将在这里生成
    };
  };
}
