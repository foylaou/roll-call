// src/services/admin.service.ts
import { supabase, wrapResponse } from './api'
import type { ApiResponse } from '../types'

/**
 * 管理員專用服務
 */
export const adminService = {
    /**
     * 建立使用者邀請
     */
    createInvitation: async (data: {
        email: string
        name: string
        group_id?: number
        rank_id?: number
        branch_of_service_id?: number
        role_id: number
        remarks?: string
    }): Promise<ApiResponse<any>> => {
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('未登入')

            // 取得當前管理員的 people_id
            const { data: adminData } = await supabase
                .from('people')
                .select('id')
                .eq('auth_user_id', user.id)
                .single()

            if (!adminData) throw new Error('找不到管理員資料')

            const { data: invitation, error } = await supabase
                .from('user_invitation')
                .insert({
                    ...data,
                    invited_by: adminData.id,
                })
                .select()
                .single()

            if (error) throw error

            // 產生邀請連結
            const { data: url, error: urlError } = await supabase
                .rpc('create_invitation_url', {
                    invitation_id: invitation.id,
                })

            if (urlError) throw urlError

            return wrapResponse({
                invitation,
                invitation_url: url,
            })
        } catch (error) {
            return wrapResponse(null, error)
        }
    },

    /**
     * 取得邀請列表
     */
    getInvitations: async (status?: string): Promise<ApiResponse<any[]>> => {
        try {
            let query = supabase
                .from('v_pending_invitations')
                .select('*')
                .order('invited_at', { ascending: false })

            if (status) {
                query = query.eq('status', status)
            }

            const { data, error } = await query

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 取消邀請
     */
    cancelInvitation: async (id: number): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase
                .from('user_invitation')
                .update({ status: '已取消' })
                .eq('id', id)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 重新發送邀請（延長過期時間）
     */
    resendInvitation: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const newExpiryDate = new Date()
            newExpiryDate.setDate(newExpiryDate.getDate() + 7)

            const { data, error } = await supabase
                .from('user_invitation')
                .update({
                    expires_at: newExpiryDate.toISOString(),
                    status: '待註冊',
                })
                .eq('id', id)
                .select()
                .single()

            if (error) throw error

            // 產生新的邀請連結
            const { data: url, error: urlError } = await supabase
                .rpc('create_invitation_url', {
                    invitation_id: id,
                })

            if (urlError) throw urlError

            return wrapResponse({
                invitation: data,
                invitation_url: url,
            })
        } catch (error) {
            return wrapResponse(null, error)
        }
    },

    /**
     * 取得審計日誌
     */
    getAuditLogs: async (params?: {
        user_id?: number
        action?: string
        dateFrom?: string
        dateTo?: string
        limit?: number
    }): Promise<ApiResponse<any[]>> => {
        try {
            let query = supabase
                .from('audit_log')
                .select(`
          *,
          user:user_id(id, name)
        `)
                .order('created_at', { ascending: false })

            if (params?.user_id) {
                query = query.eq('user_id', params.user_id)
            }
            if (params?.action) {
                query = query.eq('action', params.action)
            }
            if (params?.dateFrom) {
                query = query.gte('created_at', params.dateFrom)
            }
            if (params?.dateTo) {
                query = query.lte('created_at', params.dateTo)
            }
            if (params?.limit) {
                query = query.limit(params.limit)
            }

            const { data, error } = await query

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 取得系統設定
     */
    getSystemSettings: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('system_setting')
                .select('*')
                .order('key')

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 更新系統設定
     */
    updateSystemSetting: async (
        key: string,
        value: string
    ): Promise<ApiResponse<void>> => {
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('未登入')

            const { data: adminData } = await supabase
                .from('people')
                .select('id')
                .eq('auth_user_id', user.id)
                .single()

            const { error } = await supabase
                .from('system_setting')
                .update({
                    value,
                    updated_by: adminData?.id,
                    updated_at: new Date().toISOString(),
                })
                .eq('key', key)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 取得組織架構樹
     */
    getOrganizationTree: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('group')
                .select(`
          *,
          leader:leader_id(id, name)
        `)
                .order('level')
                .order('name')

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },

    /**
     * 建立排組
     */
    createGroup: async (data: {
        name: string
        parent_id?: number
        level: number
        leader_id?: number
        description?: string
    }): Promise<ApiResponse<any>> => {
        try {
            const { data: group, error } = await supabase
                .from('group')
                .insert(data)
                .select()
                .single()

            if (error) throw error

            return wrapResponse(group)
        } catch (error) {
            return wrapResponse(null, error)
        }
    },

    /**
     * 更新排組
     */
    updateGroup: async (
        id: number,
        data: Partial<{
            name: string
            parent_id: number
            level: number
            leader_id: number
            description: string
        }>
    ): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase
                .from('group')
                .update(data)
                .eq('id', id)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 刪除排組
     */
    deleteGroup: async (id: number): Promise<ApiResponse<void>> => {
        try {
            // 檢查是否有下層排組
            const { data: children } = await supabase
                .from('group')
                .select('id')
                .eq('parent_id', id)

            if (children && children.length > 0) {
                throw new Error('無法刪除，該排組下還有子排組')
            }

            // 檢查是否有成員
            const { data: members } = await supabase
                .from('people')
                .select('id')
                .eq('group_id', id)

            if (members && members.length > 0) {
                throw new Error('無法刪除，該排組下還有成員')
            }

            const { error } = await supabase
                .from('group')
                .delete()
                .eq('id', id)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 取得儀表板統計
     */
    getDashboardStats: async (): Promise<ApiResponse<any>> => {
        try {
            // 取得各種統計資料
            const [usersResult, invitationsResult, activitiesResult, rollCallsResult] = await Promise.all([
                supabase.from('people').select('id, is_active', { count: 'exact' }),
                supabase.from('user_invitation').select('id, status', { count: 'exact' }),
                supabase.from('activity_management').select('id, status', { count: 'exact' }),
                supabase.from('roll_call_record').select('id, status', { count: 'exact' })
                    .eq('date', new Date().toISOString().split('T')[0]),
            ])

            const stats = {
                users: {
                    total: usersResult.count || 0,
                    active: usersResult.data?.filter(u => u.is_active).length || 0,
                },
                invitations: {
                    total: invitationsResult.count || 0,
                    pending: invitationsResult.data?.filter(i => i.status === '待註冊').length || 0,
                },
                activities: {
                    total: activitiesResult.count || 0,
                    pending: activitiesResult.data?.filter(a => a.status === '待審核').length || 0,
                },
                rollCalls: {
                    total: rollCallsResult.count || 0,
                    present: rollCallsResult.data?.filter(r => r.status === '出席').length || 0,
                },
            }

            return wrapResponse(stats)
        } catch (error) {
            return wrapResponse(null, error)
        }
    },
}
