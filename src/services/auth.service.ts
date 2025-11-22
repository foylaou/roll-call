// src/services/auth.service.ts
import { supabase, wrapResponse } from './api'
import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    ApiResponse
} from '../types'

// 2. 為 validateInvitationToken 定義精確的回傳型別
// (建議之後移到 types.ts，這裡先寫出來以便理解)
export interface InvitationWithDetails {
    id: string;
    token: string;
    email: string;
    name: string;
    status: string;
    expires_at: string;
    group_id: string;
    rank_id: string;
    branch_of_service_id: string;
    role_id: string;
    invited_by: string;
    // 關聯查詢的欄位通常是物件或陣列
    group: { name: string } | null;
    rank: { name: string } | null;
    branch: { name: string } | null;
    role: { name: string } | null;
}

/**
 * 認證服務
 */
export const authService = {
    /**
     * 登入
     */
    login: async (credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: credentials.email,
                password: credentials.password,
            })

            if (error) throw error
            // 嚴格檢查 user 和 session 是否存在
            if (!data.user || !data.session) throw new Error('登入失敗：無法取得使用者資訊')

            // 取得完整的使用者資料
            // 注意：這裡不需要將 peopleData 設為 any，Supabase 會推斷型別，
            // 但因為我們沒有使用這裡的資料回傳，僅作檢查與更新，所以保持原樣即可。
            const { data: peopleData, error: peopleError } = await supabase
                .from('people')
                .select(`
                    *,
                    group:group_id(id, name),
                    rank:rank_id(id, name, abbreviation),
                    branch:branch_of_service_id(id, name, code),
                    role:role_id(id, name, permissions)
                `)
                .eq('auth_user_id', data.user.id)
                .single()

            if (peopleError) throw peopleError

            // 更新最後登入時間
            await supabase
                .from('people')
                .update({ last_login_at: new Date().toISOString() })
                .eq('id', peopleData.id)

            return wrapResponse<LoginResponse>({
                user: data.user ?? "",       // 直接使用，不再需要 as any
                session: data.session!, // 直接使用
            })
        } catch (error) {
            // 傳入 undefined 取代 null as any
            return wrapResponse<LoginResponse>(undefined, error)
        }
    },

    /**
     * 登出
     */
    logout: async (): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase.auth.signOut()
            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 註冊（透過邀請 token）
     */
    register: async (request: RegisterRequest): Promise<ApiResponse<LoginResponse>> => {
        try {
            // 1. 驗證 token 並取得邀請資訊
            const { data: invitation, error: inviteError } = await supabase
                .from('user_invitation')
                .select('*')
                .eq('token', request.token)
                .eq('status', '待註冊')
                .single()

            if (inviteError || !invitation) {
                throw new Error('邀請連結無效或已過期')
            }

            if (new Date(invitation.expires_at) < new Date()) {
                throw new Error('邀請連結已過期')
            }

            // 2. 建立 Auth 使用者
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: invitation.email,
                password: request.password,
            })

            if (authError) throw authError
            if (!authData.user || !authData.session) throw new Error('建立使用者失敗')

            // 3. 建立 people 記錄
            const { error: peopleError } = await supabase
                .from('people')
                .insert({
                    auth_user_id: authData.user.id,
                    name: invitation.name,
                    email: invitation.email,
                    group_id: invitation.group_id,
                    rank_id: invitation.rank_id,
                    branch_of_service_id: invitation.branch_of_service_id,
                    role_id: invitation.role_id,
                    hash_password: '',
                    status: '服役中',
                    is_active: true,
                    created_by: invitation.invited_by,
                })

            if (peopleError) throw peopleError

            // 4. 更新邀請狀態
            const { error: updateError } = await supabase
                .from('user_invitation')
                .update({
                    status: '已註冊',
                    registered_at: new Date().toISOString(),
                    registered_user_id: authData.user.id,
                })
                .eq('token', request.token)

            if (updateError) throw updateError

            return wrapResponse<LoginResponse>({
                user: authData.user,
                session: authData.session,
            })
        } catch (error) {
            return wrapResponse<LoginResponse>(undefined, error)
        }
    },

    /**
     * 重設密碼（發送重設連結）
     */
    resetPassword: async (email: string): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            })

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 更新密碼
     */
    updatePassword: async (newPassword: string): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase.auth.updateUser({
                password: newPassword,
            })

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 刷新 Session
     */
    refreshSession: async (): Promise<ApiResponse<LoginResponse>> => {
        try {
            const { data, error } = await supabase.auth.refreshSession()

            if (error) throw error
            if (!data.session || !data.user) throw new Error('Session 刷新失敗')

            return wrapResponse<LoginResponse>({
                user: data.user,
                session: data.session,
            })
        } catch (error) {
            return wrapResponse<LoginResponse>(undefined, error)
        }
    },

    /**
     * 驗證邀請 token
     * 回傳型別不再是 any，而是 InvitationWithDetails
     */
    validateInvitationToken: async (token: string): Promise<ApiResponse<InvitationWithDetails>> => {
        try {
            // 這裡我們需要用 generic 指定回傳型別給 Supabase
            // 或者，更安全的方法是讓 Supabase 自動推斷 (但因為有 Join，手動指定 interface 最保險)
            const { data, error } = await supabase
                .from('user_invitation')
                .select(`
                    *,
                    group:group_id(name),
                    rank:rank_id(name),
                    branch:branch_of_service_id(name),
                    role:role_id(name)
                `)
                .eq('token', token)
                .eq('status', '待註冊')
                .single()

            if (error) throw error
            if (!data) throw new Error('邀請連結無效')

            if (new Date(data.expires_at) < new Date()) {
                throw new Error('邀請連結已過期')
            }

            // 這裡做一個強制轉型，告訴 TS 我們知道資料庫回傳的結構符合 InvitationWithDetails
            // 這是移除 any 必要的權衡，除非你使用了 supabase-js 的 Database Generated Types
            return wrapResponse<InvitationWithDetails>(data as unknown as InvitationWithDetails)
        } catch (error) {
            return wrapResponse<InvitationWithDetails>(undefined, error)
        }
    },
}
