// src/stores/activityStore.ts
import { create } from 'zustand'
import type {
    ActivityDetail,
    ActivityStats,
    ActivityType, ApprovalRequest,
    CreateActivityRequest,
    PendingActivity,
    UpdateActivityRequest
} from "../types";


interface ActivityState {
    // 狀態
    myActivities: ActivityDetail[]
    pendingApprovals: PendingActivity[]
    activityTypes: ActivityType[]
    stats: ActivityStats | null
    isLoading: boolean
    error: string | null

    // Actions
    fetchMyActivities: () => Promise<void>
    fetchPendingApprovals: () => Promise<void>
    fetchActivityTypes: () => Promise<void>
    createActivity: (data: CreateActivityRequest) => Promise<void>
    updateActivity: (id: number, data: UpdateActivityRequest) => Promise<void>
    cancelActivity: (id: number) => Promise<void>
    approveActivity: (data: ApprovalRequest) => Promise<void>
    fetchStats: () => Promise<void>
    clearError: () => void
}

export const useActivityStore = create<ActivityState>((set, _get) => ({
    // 初始狀態
    myActivities: [],
    pendingApprovals: [],
    activityTypes: [],
    stats: null,
    isLoading: false,
    error: null,

    // 取得我的活動/請假
    fetchMyActivities: async () => {
        set({ isLoading: true, error: null })
        try {
            // const data = await activityService.getMyActivities()
            // set({ myActivities: data, isLoading: false })

            throw new Error('fetchMyActivities needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得活動列表失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得待審核活動（管理者用）
    fetchPendingApprovals: async () => {
        set({ isLoading: true, error: null })
        try {
            // const data = await activityService.getPendingApprovals()
            // set({ pendingApprovals: data, isLoading: false })

            throw new Error('fetchPendingApprovals needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得待審核列表失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得活動類型
    fetchActivityTypes: async () => {
        set({ isLoading: true, error: null })
        try {
            // const data = await activityService.getActivityTypes()
            // set({ activityTypes: data, isLoading: false })

            throw new Error('fetchActivityTypes needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取得活動類型失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 建立活動/請假
    createActivity: async (_data: CreateActivityRequest) => {
        set({ isLoading: true, error: null })
        try {
            // await activityService.createActivity(data)
            // 重新取得活動列表
            // await get().fetchMyActivities()
            // set({ isLoading: false })

            throw new Error('createActivity needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '建立活動失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 更新活動
    updateActivity: async (_id: number, _data: UpdateActivityRequest) => {
        set({ isLoading: true, error: null })
        try {
            // await activityService.updateActivity(id, data)
            // await get().fetchMyActivities()
            // set({ isLoading: false })

            throw new Error('updateActivity needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '更新活動失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取消活動
    cancelActivity: async (_id: number) => {
        set({ isLoading: true, error: null })
        try {
            // await activityService.cancelActivity(id)
            // await get().fetchMyActivities()
            // set({ isLoading: false })

            throw new Error('cancelActivity needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '取消活動失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 審核活動（管理者用）
    approveActivity: async (_data: ApprovalRequest) => {
        set({ isLoading: true, error: null })
        try {
            // await activityService.approveActivity(data)
            // 重新取得待審核列表
            // await get().fetchPendingApprovals()
            // set({ isLoading: false })

            throw new Error('approveActivity needs implementation in service layer')
        } catch (error) {
            if(error instanceof Error) {
                set({
                    error: error.message || '審核活動失敗',
                    isLoading: false,
                })
            }
            throw error
        }
    },

    // 取得統計資料
    fetchStats: async () => {
        set({ isLoading: true, error: null })
        try {
            // const data = await activityService.getStats()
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
