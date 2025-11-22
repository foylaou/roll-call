// src/hooks/useRollCall.ts
import { useEffect } from 'react'
import { useRollCallStore } from '../stores'
import { useToast } from './useToast'
import type { SubmitRollCallRequest } from '../types'

/**
 * 點名 Hook
 */
export const useRollCall = () => {
    const rollCallStore = useRollCallStore()
    const toast = useToast()

    const {
        todayRollCalls,
        rollCallHistory,
        rollCallTimes,
        teamOverview,
        stats,
        isLoading,
        error,
        fetchTodayRollCalls,
        fetchRollCallHistory,
        fetchRollCallTimes,
        submitRollCall,
        updateRollCall,
        fetchTeamOverview,
        fetchStats,
    } = rollCallStore

    /**
     * 提交點名（帶 Toast 提示）
     */
    const handleSubmitRollCall = async (data: SubmitRollCallRequest) => {
        try {
            await submitRollCall(data)
            toast.success('點名提交成功')
            await fetchTodayRollCalls()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '點名提交失敗')
            }
            throw error
        }
    }

    /**
     * 更新點名（帶 Toast 提示）
     */
    const handleUpdateRollCall = async (
        id: number,
        data: Partial<SubmitRollCallRequest>
    ) => {
        try {
            await updateRollCall(id, data)
            toast.success('點名更新成功')
            await fetchTodayRollCalls()
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '點名更新失敗')
            }
            throw error
        }
    }

    /**
     * 取得歷史記錄（帶日期範圍）
     */
    const loadHistory = async (dateFrom?: string, dateTo?: string) => {
        try {
            await fetchRollCallHistory(dateFrom, dateTo)
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '取得歷史記錄失敗')
            }
        }
    }

    /**
     * 取得團隊概況
     */
    const loadTeamOverview = async (date: string, rollCallTimeId: number) => {
        try {
            await fetchTeamOverview(date, rollCallTimeId)
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '取得團隊概況失敗')
            }
        }
    }

    /**
     * 取得統計資料
     */
    const loadStats = async (dateFrom: string, dateTo: string) => {
        try {
            await fetchStats(dateFrom, dateTo)
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '取得統計資料失敗')
            }
        }
    }

    /**
     * 初始化時載入今日點名和點名時間
     */
    useEffect(() => {
        fetchTodayRollCalls()
        fetchRollCallTimes()
    }, [])

    return {
        // 狀態
        todayRollCalls,
        rollCallHistory,
        rollCallTimes,
        teamOverview,
        stats,
        isLoading,
        error,

        // 方法
        submitRollCall: handleSubmitRollCall,
        updateRollCall: handleUpdateRollCall,
        loadHistory,
        loadTeamOverview,
        loadStats,
        refreshToday: fetchTodayRollCalls,
    }
}
