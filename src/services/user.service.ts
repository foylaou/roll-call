// src/services/user.service.ts
import { supabase, wrapResponse, getCurrentPeopleId } from './api'
import type {
    UserProfile,
    UpdateProfileRequest,
    UserListItem,
    UserFilter,
    ApiResponse
} from '../types'

/**
 * 使用者服務
 */
export const userService = {
    /**
     * 取得當前使用者完整資料
     */
    getProfile: async (): Promise<ApiResponse<UserProfile>> => {
        try {
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) throw new Error('未登入')

            const { data, error } = await supabase
                .from('v_people_full_info')
                .select('*')
                .eq('auth_user_id', user.id)
                .single()

            if (error) throw error
            if (!data) throw new Error('找不到使用者資料')

            return wrapResponse<UserProfile>(data)
        } catch (error) {
            return wrapResponse<UserProfile>(null as any, error)
        }
    },

    /**
     * 更新個人資料
     */
    updateProfile: async (request: UpdateProfileRequest): Promise<ApiResponse<UserProfile>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            const { error } = await supabase
                .from('people')
                .update(request)
                .eq('id', peopleId)

            if (error) throw error

            // 重新取得更新後的資料
            const profileResponse = await userService.getProfile()

            if (!profileResponse.success || !profileResponse.data) {
                throw new Error('更新後取得資料失敗')
            }

            return wrapResponse<UserProfile>(profileResponse.data)
        } catch (error) {
            return wrapResponse<UserProfile>(null as any, error)
        }
    },

    /**
     * 取得使用者列表（管理員用）
     */
    getUserList: async (filter?: UserFilter): Promise<ApiResponse<UserListItem[]>> => {
        try {
            let query = supabase
                .from('v_user_permissions')
                .select('*')
                .order('created_at', { ascending: false })

            // 套用篩選條件
            if (filter?.search) {
                query = query.or(`name.ilike.%${filter.search}%,email.ilike.%${filter.search}%`)
            }
            if (filter?.group_id) {
                query = query.eq('group_id', filter.group_id)
            }
            if (filter?.rank_id) {
                query = query.eq('rank_id', filter.rank_id)
            }
            if (filter?.role_id) {
                query = query.eq('role_id', filter.role_id)
            }
            if (filter?.status) {
                query = query.eq('status', filter.status)
            }
            if (filter?.is_active !== undefined) {
                query = query.eq('is_active', filter.is_active)
            }

            const { data, error } = await query

            if (error) throw error

            return wrapResponse<UserListItem[]>(data || [])
        } catch (error) {
            return wrapResponse<UserListItem[]>([], error)
        }
    },

    /**
     * 取得單一使用者詳細資料（管理員用）
     */
    getUserById: async (userId: number): Promise<ApiResponse<UserProfile>> => {
        try {
            const { data, error } = await supabase
                .from('v_people_full_info')
                .select('*')
                .eq('id', userId)
                .single()

            if (error) throw error
            if (!data) throw new Error('找不到使用者')

            return wrapResponse<UserProfile>(data)
        } catch (error) {
            return wrapResponse<UserProfile>(null as any, error)
        }
    },

    /**
     * 更新使用者資料（管理員用）
     */
    updateUser: async (
        userId: number,
        updates: Partial<UserProfile>
    ): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase
                .from('people')
                .update(updates)
                .eq('id', userId)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 啟用/停用使用者（管理員用）
     */
    toggleUserActive: async (
        userId: number,
        isActive: boolean
    ): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase
                .from('people')
                .update({ is_active: isActive })
                .eq('id', userId)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 變更使用者角色（管理員用）
     */
    changeUserRole: async (
        userId: number,
        roleId: number
    ): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase
                .from('people')
                .update({ role_id: roleId })
                .eq('id', userId)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 取得所有權限角色
     */
    getRoles: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('permission_role')
                .select('*')
                .order('id')

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 取得所有排組
     */
    getGroups: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('group')
                .select('*')
                .order('level', { ascending: true })

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 取得所有位階
     */
    getRanks: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('rank')
                .select('*')
                .order('sort_order')

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 取得所有官科
     */
    getBranches: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('branch_of_service')
                .select('*')
                .order('name')

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },
}
