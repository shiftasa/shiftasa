/**
 * 共享 TypeScript 类型定义
 */

// 租户相关类型
export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  domain?: string;
  logo_url?: string;
  settings: TenantSettings;
  created_at: string;
  updated_at: string;
}

export interface TenantSettings {
  timezone: string;
  locale: string;
  features: Record<string, boolean>;
}

// 用户相关类型
export interface User {
  id: string;
  tenant_id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type UserRole = "super_admin" | "tenant_admin" | "manager" | "employee";

// 班次相关类型
export interface Shift {
  id: string;
  tenant_id: string;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  location?: string;
  status: ShiftStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type ShiftStatus = "draft" | "published" | "cancelled";

// 班次分配类型
export interface ShiftAssignment {
  id: string;
  shift_id: string;
  user_id: string;
  status: AssignmentStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type AssignmentStatus = "pending" | "accepted" | "rejected" | "completed";

// API 响应类型
export interface ApiResponse<T> {
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
}

// 分页类型
export interface PaginationParams {
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}
