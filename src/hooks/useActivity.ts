// src/hooks/useActivity.ts
import { useEffect } from 'react'
import { useActivityStore } from '../stores'
import { useToast } from './useToast'
import type {
    CreateActivityRequest,
    UpdateActivityRequest,
    ApprovalRequest,
} from '../types'

/**
 * 活動/請假 Hook
 */
export const useActivity = () => {
    const activityStore = useActivityStore()
    const toast = useToast()

    const {
        myActivities,
        pendingApprovals,
        activityTypes,
        stats,
        isLoading,
        error,
        fetchMyActivities,
        fetchPendingApprovals,
        fetchActivityTypes,
        createActivity,
        updateActivity,
        cancelActivity,
        approveActivity,
        fetchStats,
    } = activityStore

    /**
     * 建立活動（帶 Toast 提示）
     */
    const handleCreateActivity = async (data: CreateActivityRequest) => {
        try {
            await createActivity(data)
            toast.success('申請已送出')
            await fetchMyActivities()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '申請失敗')
            }
            throw error
        }
    }

    /**
     * 更新活動（帶 Toast 提示）
     */
    const handleUpdateActivity = async (
        id: number,
        data: UpdateActivityRequest
    ) => {
        try {
            await updateActivity(id, data)
            toast.success('更新成功')
            await fetchMyActivities()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '更新失敗')
            }
            throw error
        }
    }

    /**
     * 取消活動（帶 Toast 提示）
     */
    const handleCancelActivity = async (id: number) => {
        try {
            await cancelActivity(id)
            toast.success('已取消')
            await fetchMyActivities()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '取消失敗')
            }
            throw error
        }
    }

    /**
     * 審核活動（帶 Toast 提示）
     */
    const handleApproveActivity = async (data: ApprovalRequest) => {
        try {
            await approveActivity(data)
            toast.success(data.status === '核准' ? '已核准' : '已駁回')
            await fetchPendingApprovals()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '審核失敗')
            }
            throw error
        }
    }

    /**
     * 載入待審核列表
     */
    const loadPendingApprovals = async () => {
        try {
            await fetchPendingApprovals()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '取得待審核列表失敗')
            }
        }
    }

    /**
     * 載入統計資料
     */
    const loadStats = async () => {
        try {
            await fetchStats()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '取得統計資料失敗')
            }
        }
    }

    /**
     * 初始化時載入資料
     */
    useEffect(() => {
        fetchMyActivities()
        fetchActivityTypes()
    }, [])

    return {
        // 狀態
        myActivities,
        pendingApprovals,
        activityTypes,
        stats,
        isLoading,
        error,

        // 方法
        createActivity: handleCreateActivity,
        updateActivity: handleUpdateActivity,
        cancelActivity: handleCancelActivity,
        approveActivity: handleApproveActivity,
        loadPendingApprovals,
        loadStats,
        refresh: fetchMyActivities,
    }
}
