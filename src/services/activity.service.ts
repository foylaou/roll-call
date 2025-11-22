// src/services/activity.service.ts
import { supabase, wrapResponse, getCurrentPeopleId } from './api'
import type {
    Activity,
    ActivityDetail,
    ActivityType,
    CreateActivityRequest,
    UpdateActivityRequest,
    ApprovalRequest,
    ActivityQuery,
    ActivityStats,
    PendingActivity,
    ApiResponse,
} from '../types'

/**
 * 活動/請假服務
 */
export const activityService = {
    /**
     * 取得我的活動/請假
     */
    getMyActivities: async (): Promise<ApiResponse<ActivityDetail[]>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            const { data, error } = await supabase
                .from('activity_management')
                .select(`
          *,
          activity_type:activity_type_id(id, name, color_code),
          approver:approver_id(id, name)
        `)
                .eq('people_id', peopleId)
                .order('created_at', { ascending: false })

            if (error) throw error

            return wrapResponse<ActivityDetail[]>(data || [])
        } catch (error) {
            return wrapResponse<ActivityDetail[]>([], error)
        }
    },

    /**
     * 取得活動詳情
     */
    getActivityById: async (id: number): Promise<ApiResponse<ActivityDetail>> => {
        try {
            const { data, error } = await supabase
                .from('activity_management')
                .select(`
          *,
          people:people_id(id, name),
          activity_type:activity_type_id(id, name, color_code),
          approver:approver_id(id, name),
          approval_records:approval_record(
            *,
            approver:approver_id(id, name)
          )
        `)
                .eq('id', id)
                .single()

            if (error) throw error
            if (!data) throw new Error('找不到活動')

            return wrapResponse<ActivityDetail>(data)
        } catch (error) {
            return wrapResponse<ActivityDetail>(null as any, error)
        }
    },

    /**
     * 建立活動/請假
     */
    createActivity: async (
        request: CreateActivityRequest
    ): Promise<ApiResponse<Activity>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            const { data, error } = await supabase
                .from('activity_management')
                .insert({
                    ...request,
                    people_id: peopleId,
                    status: '待審核',
                })
                .select()
                .single()

            if (error) throw error

            return wrapResponse<Activity>(data)
        } catch (error) {
            return wrapResponse<Activity>(null as any, error)
        }
    },

    /**
     * 更新活動（僅待審核狀態可更新）
     */
    updateActivity: async (
        id: number,
        request: UpdateActivityRequest
    ): Promise<ApiResponse<void>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            // 檢查是否為本人的活動且為待審核狀態
            const { data: activity } = await supabase
                .from('activity_management')
                .select('people_id, status')
                .eq('id', id)
                .single()

            if (!activity) {
                throw new Error('找不到活動')
            }

            if (activity.people_id !== peopleId) {
                throw new Error('無權限修改此活動')
            }

            if (activity.status !== '待審核') {
                throw new Error('只能修改待審核的活動')
            }

            const { error } = await supabase
                .from('activity_management')
                .update(request)
                .eq('id', id)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 取消活動
     */
    cancelActivity: async (id: number): Promise<ApiResponse<void>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            // 檢查是否為本人的活動
            const { data: activity } = await supabase
                .from('activity_management')
                .select('people_id, status')
                .eq('id', id)
                .single()

            if (!activity) {
                throw new Error('找不到活動')
            }

            if (activity.people_id !== peopleId) {
                throw new Error('無權限取消此活動')
            }

            if (activity.status === '已取消') {
                throw new Error('活動已經取消')
            }

            const { error } = await supabase
                .from('activity_management')
                .update({ status: '已取消' })
                .eq('id', id)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 取得待審核活動（管理者用）
     */
    getPendingApprovals: async (
        groupId?: number
    ): Promise<ApiResponse<PendingActivity[]>> => {
        try {
            let query = supabase
                .from('v_pending_activities')
                .select('*')
                .order('created_at', { ascending: false })

            if (groupId) {
                query = query.eq('group_id', groupId)
            }

            const { data, error } = await query

            if (error) throw error

            return wrapResponse<PendingActivity[]>(data || [])
        } catch (error) {
            return wrapResponse<PendingActivity[]>([], error)
        }
    },

    /**
     * 審核活動（管理者用）
     */
    approveActivity: async (
        request: ApprovalRequest
    ): Promise<ApiResponse<void>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            // 開始交易
            const { error: updateError } = await supabase
                .from('activity_management')
                .update({
                    status: request.status === '核准' ? '已核准' : '已駁回',
                    approver_id: peopleId,
                })
                .eq('id', request.activity_id)

            if (updateError) throw updateError

            // 建立審核記錄
            const { error: recordError } = await supabase
                .from('approval_record')
                .insert({
                    activity_id: request.activity_id,
                    approver_id: peopleId,
                    approval_date: new Date().toISOString().split('T')[0],
                    status: request.status,
                    comments: request.comments,
                })

            if (recordError) throw recordError

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 查詢活動
     */
    queryActivities: async (
        query: ActivityQuery
    ): Promise<ApiResponse<ActivityDetail[]>> => {
        try {
            let dbQuery = supabase
                .from('activity_management')
                .select(`
          *,
          people:people_id(id, name, group_id),
          activity_type:activity_type_id(id, name, color_code),
          approver:approver_id(id, name)
        `)
                .order('created_at', { ascending: false })

            if (query.people_id) {
                dbQuery = dbQuery.eq('people_id', query.people_id)
            }
            if (query.activity_type_id) {
                dbQuery = dbQuery.eq('activity_type_id', query.activity_type_id)
            }
            if (query.status) {
                dbQuery = dbQuery.eq('status', query.status)
            }
            if (query.date_from) {
                dbQuery = dbQuery.gte('date_from', query.date_from)
            }
            if (query.date_to) {
                dbQuery = dbQuery.lte('date_to', query.date_to)
            }

            const { data, error } = await dbQuery

            if (error) throw error

            return wrapResponse<ActivityDetail[]>(data || [])
        } catch (error) {
            return wrapResponse<ActivityDetail[]>([], error)
        }
    },

    /**
     * 取得活動類型
     */
    getActivityTypes: async (): Promise<ApiResponse<ActivityType[]>> => {
        try {
            const { data, error } = await supabase
                .from('activity_type')
                .select('*')
                .order('id')

            if (error) throw error

            return wrapResponse<ActivityType[]>(data || [])
        } catch (error) {
            return wrapResponse<ActivityType[]>([], error)
        }
    },

    /**
     * 取得統計資料
     */
    getStats: async (): Promise<ApiResponse<ActivityStats>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            const { data, error } = await supabase
                .from('activity_management')
                .select('status')
                .eq('people_id', peopleId)

            if (error) throw error

            const activities = data || []
            const stats: ActivityStats = {
                total: activities.length,
                pending: activities.filter(a => a.status === '待審核').length,
                approved: activities.filter(a => a.status === '已核准').length,
                rejected: activities.filter(a => a.status === '已駁回').length,
                cancelled: activities.filter(a => a.status === '已取消').length,
            }

            return wrapResponse<ActivityStats>(stats)
        } catch (error) {
            return wrapResponse<ActivityStats>(null as any, error)
        }
    },
}
