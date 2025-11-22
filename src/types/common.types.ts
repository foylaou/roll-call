// src/types/common.types.ts

// API 回應格式
import * as React from "react";

export interface ApiResponse<T> {
    data: T
    error: ApiError | string
    success: boolean
}

// API 錯誤格式
export interface ApiError {
    message: string
    code?: string
    details?: Record<string,string[]>
}

// 分頁參數
export interface PaginationParams {
    page: number
    pageSize: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
}

// 分頁回應
export interface PaginatedResponse<T> {
    data: T[]
    total: number
    page: number
    pageSize: number
    totalPages: number
}

// 選項格式（用於下拉選單等）
export interface Option {
    value: string | number
    label: string
    disabled?: boolean
}

// 表單欄位錯誤
export interface FieldError {
    field: string
    message: string
}

// 日期範圍
export interface DateRange {
    startDate: string
    endDate: string
}

// 時間範圍
export interface TimeRange {
    startTime: string
    endTime: string
}

// 統計數據基本格式
export interface StatItem {
    label: string
    value: number | string
    trend?: 'up' | 'down' | 'stable'
    trendValue?: number
    unit?: string
}

// Toast 訊息類型
export type ToastType = 'success' | 'error' | 'warning' | 'info'

// Toast 訊息格式
export interface ToastMessage {
    id?: string
    type: ToastType
    message: string
    duration?: number
}

// 表格欄位定義
export interface TableColumn<T> {
    key: keyof T | string
    label: string
    sortable?: boolean
    width?: string
    align?: 'left' | 'center' | 'right'
    render?: (value: string | number| string[], record: T) => React.ReactNode
}

// 狀態標籤
export type StatusBadge = 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'ghost'
