/**
 * Supabase 客户端配置
 */

import { createClient } from "@supabase/supabase-js";

// 从环境变量获取 Supabase 配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase URL 或 Anon Key 未配置，请检查环境变量"
  );
}

/**
 * 创建 Supabase 客户端实例
 * @param accessToken 可选的访问令牌（用于服务端）
 */
export const createSupabaseClient = (accessToken?: string) => {
  const options: {
    auth?: {
      persistSession?: boolean;
      autoRefreshToken?: boolean;
      detectSessionInUrl?: boolean;
    };
    global?: {
      headers?: Record<string, string>;
    };
  } = {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  };

  // 如果提供了访问令牌，添加到请求头
  if (accessToken) {
    options.global = {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };
  }

  return createClient(supabaseUrl, supabaseAnonKey, options);
};

/**
 * 默认 Supabase 客户端（用于客户端）
 */
export const supabase = createSupabaseClient();

// 导出类型（将在生成数据库类型后使用）
export type { Database } from "./database.types";
