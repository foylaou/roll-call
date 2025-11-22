// src/types/rollCall.types.ts

// 點名紀錄
export interface RollCallRecord {
    id: number
    roll_call_time_id: number
    people_id: number
    date: string
    status: string
    reason?: string
    approver_id?: number
    remarks?: string
    created_at: string
    updated_at: string
}

// 點名紀錄（含關聯資料）
export interface RollCallRecordDetail extends RollCallRecord {
    roll_call_time_name?: string
    people_name?: string
    approver_name?: string
}

// 點名時間管理
export interface RollCallTime {
    id: number
    name: string
    time_from: string
    time_to: string
    weekday: string // "1,2,3,4,5"
    is_active: boolean
    description?: string
    sort_order: number
}

// 點名狀態類型
export interface RollCallStatusType {
    id: number
    name: string
    description?: string
    color_code: string
    requires_approval: boolean
}

// 提交點名請求
export interface SubmitRollCallRequest {
    roll_call_time_id: number
    date: string
    status: string
    reason?: string
    remarks?: string
}

// 更新點名請求
export interface UpdateRollCallRequest {
    status?: string
    reason?: string
    remarks?: string
    approver_id?: number
}

// 點名統計
export interface RollCallStats {
    total: number
    present: number
    leave: number
    duty: number
    absent: number
    late: number
    other: number
    presentRate: number
}

// 點名統計（按日期）
export interface DailyRollCallStats {
    date: string
    stats: RollCallStats
}

// 點名查詢參數
export interface RollCallQuery {
    date?: string
    dateFrom?: string
    dateTo?: string
    roll_call_time_id?: number
    people_id?: number
    status?: string
    group_id?: number
}

// 團隊點名概況（管理者用）
export interface TeamRollCallOverview {
    date: string
    roll_call_time_name: string
    total_members: number
    submitted: number
    pending: number
    present: number
    absent: number
    records: RollCallRecordDetail[]
}

// 點名日曆事件
export interface RollCallEvent {
    id: number
    date: string
    time_name: string
    status: string
    reason?: string
}
