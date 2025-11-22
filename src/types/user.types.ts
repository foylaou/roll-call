// src/types/user.types.ts

// 使用者完整資訊
export interface User {
    id: number
    auth_user_id: string
    name: string
    email: string
    mobile?: string
    line_id?: string
    sex?: '男' | '女' | '其他'
    nickname?: string
    birth_date?: string
    enlistment_date?: string
    discharge_date?: string
    blood_type?: string
    emergency_contact?: string
    emergency_phone?: string
    status: '服役中' | '退伍' | '停役' | '其他'
    is_active: boolean
    last_login_at?: string
    created_at: string
    updated_at: string

    // 關聯資料
    group_id?: number
    rank_id?: number
    branch_of_service_id?: number
    role_id: number
    created_by?: number

    // 額外欄位
    remarks?: string
}

// 使用者個人檔案（含關聯資料）
export interface UserProfile extends User {
    group_name?: string
    rank_name?: string
    rank_abbreviation?: string
    branch_name?: string
    role_name?: string
    permissions?: string[]
}

// 更新個人資料請求
export interface UpdateProfileRequest {
    name?: string
    mobile?: string
    line_id?: string
    nickname?: string
    emergency_contact?: string
    emergency_phone?: string
}

// 排組資訊
export interface Group {
    id: number
    name: string
    parent_id?: number
    level: number
    leader_id?: number
    description?: string
    created_at: string
    updated_at: string
}

// 位階資訊
export interface Rank {
    id: number
    name: string
    type_id: number
    abbreviation: string
    sort_order: number
    pay_grade?: string
}

// 位階類型
export interface RankType {
    id: number
    name: string
    description?: string
    sort_order: number
}

// 官科資訊
export interface BranchOfService {
    id: number
    name: string
    code: string
    description?: string
}

// 權限角色
export interface PermissionRole {
    id: number
    name: string
    description?: string
    permissions: string[]
}

// 使用者列表項目（用於管理頁面）
export interface UserListItem {
    id: number
    name: string
    email: string
    group_name?: string
    rank_name?: string
    role_name?: string
    status: string
    is_active: boolean
    last_login_at?: string
    created_at: string
}

// 使用者篩選條件
export interface UserFilter {
    search?: string
    group_id?: number
    rank_id?: number
    role_id?: number
    status?: string
    is_active?: boolean
}
