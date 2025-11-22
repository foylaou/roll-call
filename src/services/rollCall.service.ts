// src/services/rollCall.service.ts
import { supabase, wrapResponse, getCurrentPeopleId } from './api'
import type {
    RollCallRecord,
    RollCallRecordDetail,
    RollCallTime,
    SubmitRollCallRequest,
    UpdateRollCallRequest,
    RollCallQuery,
    RollCallStats,
    TeamRollCallOverview,
    ApiResponse,
} from '../types'

/**
 * 點名服務
 */
export const rollCallService = {
    /**
     * 取得今日點名記錄
     */
    getTodayRollCalls: async (): Promise<ApiResponse<RollCallRecordDetail[]>> => {
        try {
            const peopleId = await getCurrentPeopleId()
            const today = new Date().toISOString().split('T')[0]

            const { data, error } = await supabase
                .from('roll_call_record')
                .select(`
          *,
          roll_call_time:roll_call_time_id(id, name, time_from, time_to)
        `)
                .eq('people_id', peopleId)
                .eq('date', today)
                .order('created_at', { ascending: false })

            if (error) throw error

            return wrapResponse<RollCallRecordDetail[]>(data || [])
        } catch (error) {
            return wrapResponse<RollCallRecordDetail[]>([], error)
        }
    },

    /**
     * 取得歷史點名記錄
     */
    getRollCallHistory: async (
        dateFrom?: string,
        dateTo?: string
    ): Promise<ApiResponse<RollCallRecordDetail[]>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            let query = supabase
                .from('roll_call_record')
                .select(`
          *,
          roll_call_time:roll_call_time_id(id, name, time_from, time_to),
          approver:approver_id(id, name)
        `)
                .eq('people_id', peopleId)
                .order('date', { ascending: false })
                .order('created_at', { ascending: false })

            if (dateFrom) {
                query = query.gte('date', dateFrom)
            }
            if (dateTo) {
                query = query.lte('date', dateTo)
            }

            const { data, error } = await query

            if (error) throw error

            return wrapResponse<RollCallRecordDetail[]>(data || [])
        } catch (error) {
            return wrapResponse<RollCallRecordDetail[]>([], error)
        }
    },

    /**
     * 取得點名時間設定
     */
    getRollCallTimes: async (): Promise<ApiResponse<RollCallTime[]>> => {
        try {
            const { data, error } = await supabase
                .from('roll_call_time')
                .select('*')
                .eq('is_active', true)
                .order('sort_order')

            if (error) throw error

            return wrapResponse<RollCallTime[]>(data || [])
        } catch (error) {
            return wrapResponse<RollCallTime[]>([], error)
        }
    },

    /**
     * 提交點名
     */
    submitRollCall: async (
        request: SubmitRollCallRequest
    ): Promise<ApiResponse<RollCallRecord>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            // 檢查是否已經點名過
            const { data: existing } = await supabase
                .from('roll_call_record')
                .select('id')
                .eq('people_id', peopleId)
                .eq('roll_call_time_id', request.roll_call_time_id)
                .eq('date', request.date)
                .single()

            if (existing) {
                throw new Error('今日此時段已經點名過')
            }

            const { data, error } = await supabase
                .from('roll_call_record')
                .insert({
                    ...request,
                    people_id: peopleId,
                })
                .select()
                .single()

            if (error) throw error

            return wrapResponse<RollCallRecord>(data)
        } catch (error) {
            return wrapResponse<RollCallRecord>(null as any, error)
        }
    },

    /**
     * 更新點名（管理者用）
     */
    updateRollCall: async (
        id: number,
        request: UpdateRollCallRequest
    ): Promise<ApiResponse<void>> => {
        try {
            const { error } = await supabase
                .from('roll_call_record')
                .update(request)
                .eq('id', id)

            if (error) throw error

            return wrapResponse<void>(undefined)
        } catch (error) {
            return wrapResponse<void>(undefined, error)
        }
    },

    /**
     * 查詢點名記錄
     */
    queryRollCalls: async (
        query: RollCallQuery
    ): Promise<ApiResponse<RollCallRecordDetail[]>> => {
        try {
            let dbQuery = supabase
                .from('roll_call_record')
                .select(`
          *,
          people:people_id(id, name, group_id),
          roll_call_time:roll_call_time_id(id, name),
          approver:approver_id(id, name)
        `)
                .order('date', { ascending: false })
                .order('created_at', { ascending: false })

            if (query.date) {
                dbQuery = dbQuery.eq('date', query.date)
            }
            if (query.dateFrom) {
                dbQuery = dbQuery.gte('date', query.dateFrom)
            }
            if (query.dateTo) {
                dbQuery = dbQuery.lte('date', query.dateTo)
            }
            if (query.roll_call_time_id) {
                dbQuery = dbQuery.eq('roll_call_time_id', query.roll_call_time_id)
            }
            if (query.people_id) {
                dbQuery = dbQuery.eq('people_id', query.people_id)
            }
            if (query.status) {
                dbQuery = dbQuery.eq('status', query.status)
            }

            const { data, error } = await dbQuery

            if (error) throw error

            return wrapResponse<RollCallRecordDetail[]>(data || [])
        } catch (error) {
            return wrapResponse<RollCallRecordDetail[]>([], error)
        }
    },

    /**
     * 取得團隊點名概況（管理者用）
     */
    getTeamOverview: async (
        date: string,
        rollCallTimeId: number,
        groupId?: number
    ): Promise<ApiResponse<TeamRollCallOverview>> => {
        try {
            // 如果沒有指定 groupId，使用當前使用者的 group
            let targetGroupId = groupId
            if (!targetGroupId) {
                const peopleId = await getCurrentPeopleId()
                const { data: userData } = await supabase
                    .from('people')
                    .select('group_id')
                    .eq('id', peopleId)
                    .single()

                targetGroupId = userData?.group_id
            }

            if (!targetGroupId) {
                throw new Error('找不到所屬排組')
            }

            // 取得該排組的所有成員
            const { data: members, error: membersError } = await supabase
                .from('people')
                .select('id, name')
                .eq('group_id', targetGroupId)
                .eq('is_active', true)

            if (membersError) throw membersError

            const memberIds = members?.map(m => m.id) || []

            // 取得點名記錄
            const { data: records, error: recordsError } = await supabase
                .from('roll_call_record')
                .select(`
          *,
          people:people_id(id, name)
        `)
                .eq('date', date)
                .eq('roll_call_time_id', rollCallTimeId)
                .in('people_id', memberIds)

            if (recordsError) throw recordsError

            // 取得點名時間名稱
            const { data: timeData } = await supabase
                .from('roll_call_time')
                .select('name')
                .eq('id', rollCallTimeId)
                .single()

            const totalMembers = members?.length || 0
            const submitted = records?.length || 0
            const present = records?.filter(r => r.status === '出席').length || 0
            const absent = records?.filter(r => r.status === '缺席').length || 0

            const overview: TeamRollCallOverview = {
                date,
                roll_call_time_name: timeData?.name || '',
                total_members: totalMembers,
                submitted,
                pending: totalMembers - submitted,
                present,
                absent,
                records: records || [],
            }

            return wrapResponse<TeamRollCallOverview>(overview)
        } catch (error) {
            return wrapResponse<TeamRollCallOverview>(null as any, error)
        }
    },

    /**
     * 取得統計資料
     */
    getStats: async (
        dateFrom: string,
        dateTo: string
    ): Promise<ApiResponse<RollCallStats>> => {
        try {
            const peopleId = await getCurrentPeopleId()

            const { data, error } = await supabase
                .from('roll_call_record')
                .select('status')
                .eq('people_id', peopleId)
                .gte('date', dateFrom)
                .lte('date', dateTo)

            if (error) throw error

            const records = data || []
            const total = records.length
            const present = records.filter(r => r.status === '出席').length
            const leave = records.filter(r => r.status === '請假').length
            const duty = records.filter(r => r.status === '公差').length
            const absent = records.filter(r => r.status === '缺席').length
            const late = records.filter(r => r.status === '遲到').length
            const other = total - (present + leave + duty + absent + late)

            const stats: RollCallStats = {
                total,
                present,
                leave,
                duty,
                absent,
                late,
                other,
                presentRate: total > 0 ? (present / total) * 100 : 0,
            }

            return wrapResponse<RollCallStats>(stats)
        } catch (error) {
            return wrapResponse<RollCallStats>(null as any, error)
        }
    },

    /**
     * 取得點名狀態類型
     */
    getStatusTypes: async (): Promise<ApiResponse<any[]>> => {
        try {
            const { data, error } = await supabase
                .from('roll_call_status_type')
                .select('*')
                .order('id')

            if (error) throw error

            return wrapResponse(data || [])
        } catch (error) {
            return wrapResponse([], error)
        }
    },
}
