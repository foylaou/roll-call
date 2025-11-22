// src/stores/rollCallStore.ts
import { create } from 'zustand'
import type {
    RollCallRecord,
    RollCallRecordDetail,
    RollCallStats,
    RollCallTime,
    SubmitRollCallRequest,
    TeamRollCallOverview
} from "../types";


interface RollCallState {
    // 狀態
    todayRollCalls: RollCallRecordDetail[]
    rollCallHistory: RollCallRecordDetail[]
    rollCallTimes: RollCallTime[]
    teamOverview: TeamRollCallOverview | null
    stats: RollCallStats | null
    isLoading: boolean
    error: string | null

    // Actions
    fetchTodayRollCalls: () => Promise<void>
    fetchRollCallHistory: (dateFrom?: string, dateTo?: string) => Promise<void>
    fetchRollCallTimes: () => Promise<void>
    submitRollCall: (data: SubmitRollCallRequest) => Promise<void>
    updateRollCall: (id: number, data: Partial<RollCallRecord>) => Promise<void>
    fetchTeamOverview: (date: string, rollCallTimeId: number) => Promise<void>
    fetchStats: (dateFrom: string, dateTo: string) => Promise<void>
    clearError: () => void
}

export const useRollCallStore = create<RollCallState>((set, _get) => ({
    // 初始狀態
    todayRollCalls: [],
    rollCallHistory: [],
    rollCallTimes: [],
    teamOverview: null,
    stats: null,
    isLoading: false,
    error: null,

    // 取得今日點名
    fetchTodayRollCalls: async () => {
        set({ isLoading: true, error: null })
        try {
            // 實際 API 呼叫會在 service 層實作
            // const data = await rollCallService.getTodayRollCalls()
            // set({ todayRollCalls: data, isLoading: false })

            throw new Error('fetchTodayRollCalls needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得今日點名失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得歷史點名記錄
    fetchRollCallHistory: async (_dateFrom?: string, _dateTo?: string) => {
        set({ isLoading: true, error: null })
        try {
            // const data = await rollCallService.getRollCallHistory(dateFrom, dateTo)
            // set({ rollCallHistory: data, isLoading: false })

            throw new Error('fetchRollCallHistory needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得歷史記錄失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得點名時間設定
    fetchRollCallTimes: async () => {
        set({ isLoading: true, error: null })
        try {
            // const data = await rollCallService.getRollCallTimes()
            // set({ rollCallTimes: data, isLoading: false })

            throw new Error('fetchRollCallTimes needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得點名時間失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 提交點名
    submitRollCall: async (_data: SubmitRollCallRequest) => {
        set({ isLoading: true, error: null })
        try {
            // const result = await rollCallService.submitRollCall(data)
            // 更新今日點名列表
            // await get().fetchTodayRollCalls()
            // set({ isLoading: false })

            throw new Error('submitRollCall needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '提交點名失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 更新點名（管理者用）
    updateRollCall: async (_id: number, _data: Partial<RollCallRecord>) => {
        set({ isLoading: true, error: null })
        try {
            // await rollCallService.updateRollCall(id, data)
            // 重新取得資料
            // await get().fetchTodayRollCalls()
            // set({ isLoading: false })

            throw new Error('updateRollCall needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '更新點名失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得團隊點名概況（管理者用）
    fetchTeamOverview: async (_date: string, _rollCallTimeId: number) => {
        set({ isLoading: true, error: null })
        try {
            // const data = await rollCallService.getTeamOverview(date, rollCallTimeId)
            // set({ teamOverview: data, isLoading: false })

            throw new Error('fetchTeamOverview needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得團隊概況失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得統計資料
    fetchStats: async (_dateFrom: string, _dateTo: string) => {
        set({ isLoading: true, error: null })
        try {
            // const data = await rollCallService.getStats(dateFrom, dateTo)
            // set({ stats: data, isLoading: false })

            throw new Error('fetchStats needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得統計資料失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 清除錯誤
    clearError: () => set({ error: null }),
}))
