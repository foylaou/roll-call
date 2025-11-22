// src/types/activity.types.ts

// 活動管理
export interface Activity {
    id: number
    people_id: number
    activity_type_id: number
    date_from: string
    date_to: string
    time_from?: string
    time_to?: string
    reason?: string
    destination?: string
    approver_id?: number
    status: '待審核' | '已核准' | '已駁回' | '已取消' | string
    remarks?: string
    created_at: string
    updated_at: string
}

// 活動詳細資訊（含關聯資料）
export interface ActivityDetail extends Activity {
    people_name?: string
    activity_type_name?: string
    approver_name?: string
    approval_records?: ApprovalRecord[]
}

// 活動類型
export interface ActivityType {
    id: number
    name: string
    description?: string
    requires_approval: boolean
    max_duration_days?: number
    color_code: string
}

// 核准紀錄
export interface ApprovalRecord {
    id: number
    activity_id: number
    approver_id: number
    approval_date: string
    status: '核准' | '駁回' | '待審'
    comments?: string
    created_at: string
    approver_name?: string
}

// 建立活動請求
export interface CreateActivityRequest {
    activity_type_id: number
    date_from: string
    date_to: string
    time_from?: string
    time_to?: string
    reason: string
    destination?: string
    remarks?: string
}

// 更新活動請求
export interface UpdateActivityRequest {
    date_from?: string
    date_to?: string
    time_from?: string
    time_to?: string
    reason?: string
    destination?: string
    remarks?: string
}

// 審核活動請求
export interface ApprovalRequest {
    activity_id: number
    status: '核准' | '駁回'
    comments?: string
}

// 活動查詢參數
export interface ActivityQuery {
    people_id?: number
    activity_type_id?: number
    status?: string
    date_from?: string
    date_to?: string
    group_id?: number
}

// 活動統計
export interface ActivityStats {
    total: number
    pending: number
    approved: number
    rejected: number
    cancelled: number
}

// 待審核活動（管理者用）
export interface PendingActivity extends ActivityDetail {
    people_group_name?: string
    people_rank_name?: string
    days_requested: number
}

// 活動日曆事件
export interface ActivityEvent {
    id: number
    title: string
    start: string
    end: string
    type: string
    status: string
    color?: string
}
