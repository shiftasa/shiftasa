/**
 * Next.js 中间件 - 处理多租户子域名路由
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // 获取请求的主机名
  const hostname = request.headers.get("host") || "";
  const url = request.nextUrl.clone();

  // 解析子域名（例如：tenant1.shiftasa.com -> tenant1）
  const subdomain = hostname.split(".")[0];

  // 如果是主域名（shiftasa.com）或 localhost，跳过子域名处理
  if (
    hostname === "shiftasa.com" ||
    hostname === "www.shiftasa.com" ||
    hostname.includes("localhost") ||
    hostname.includes("127.0.0.1") ||
    hostname.includes("vercel.app")
  ) {
    // 主域名可以显示租户选择页面或默认内容
    return NextResponse.next();
  }

  // 将子域名添加到请求头，供应用使用
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-tenant-subdomain", subdomain);

  // 创建 Supabase 客户端用于验证租户
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // 设置 Supabase 会话（如果需要）
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          request.cookies.set({
            name,
            value,
            ...options,
          });
          response.cookies.set({
            name,
            value,
            ...options,
          });
        },
        remove(name: string, options: any) {
          request.cookies.set({
            name,
            value: "",
            ...options,
          });
          response.cookies.set({
            name,
            value: "",
            ...options,
          });
        },
      },
    }
  );

  // 验证租户是否存在（可选，可以在应用层实现）
  // 这里仅做基础路由处理

  return response;
}

export const config = {
  matcher: [
    /*
     * 匹配所有路径，除了：
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
