// src/utils/date.ts
import { DATE_FORMATS } from '../config/constants'

/**
 * 格式化日期
 * @param date 日期字串或 Date 物件
 * @param format 格式（預設：YYYY-MM-DD）
 */
export const formatDate = (
    date: string | Date | null | undefined,
    format: string = DATE_FORMATS.DISPLAY
): string => {
    if (!date) return ''

    const d = typeof date === 'string' ? new Date(date) : date

    if (isNaN(d.getTime())) return ''

    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')

    return format
        .replace('YYYY', String(year))
        .replace('MM', month)
        .replace('DD', day)
        .replace('HH', hours)
        .replace('mm', minutes)
        .replace('ss', seconds)
}

/**
 * 格式化時間
 * @param time 時間字串
 */
export const formatTime = (time: string | null | undefined): string => {
    if (!time) return ''
    return time.substring(0, 5) // HH:mm
}

/**
 * 取得今日日期字串
 */
export const getToday = (): string => {
    return formatDate(new Date(), DATE_FORMATS.DISPLAY)
}

/**
 * 取得本週日期範圍
 */
export const getThisWeek = (): { start: string; end: string } => {
    const now = new Date()
    const dayOfWeek = now.getDay()
    const monday = new Date(now)
    monday.setDate(now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1))
    const sunday = new Date(monday)
    sunday.setDate(monday.getDate() + 6)

    return {
        start: formatDate(monday),
        end: formatDate(sunday),
    }
}

/**
 * 取得本月日期範圍
 */
export const getThisMonth = (): { start: string; end: string } => {
    const now = new Date()
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)

    return {
        start: formatDate(firstDay),
        end: formatDate(lastDay),
    }
}

/**
 * 計算兩個日期之間的天數
 */
export const getDaysBetween = (
    start: string | Date,
    end: string | Date
): number => {
    const startDate = typeof start === 'string' ? new Date(start) : start
    const endDate = typeof end === 'string' ? new Date(end) : end

    const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    return diffDays
}

/**
 * 檢查是否為今天
 */
export const isToday = (date: string | Date): boolean => {
    const d = typeof date === 'string' ? new Date(date) : date
    const today = new Date()

    return (
        d.getDate() === today.getDate() &&
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
    )
}

/**
 * 檢查是否為過去的日期
 */
export const isPast = (date: string | Date): boolean => {
    const d = typeof date === 'string' ? new Date(date) : date
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return d < today
}

/**
 * 檢查是否為未來的日期
 */
export const isFuture = (date: string | Date): boolean => {
    const d = typeof date === 'string' ? new Date(date) : date
    const today = new Date()
    today.setHours(23, 59, 59, 999)

    return d > today
}

/**
 * 相對時間顯示（例如：2小時前）
 */
export const getRelativeTime = (date: string | Date): string => {
    const d = typeof date === 'string' ? new Date(date) : date
    const now = new Date()
    const diffSeconds = Math.floor((now.getTime() - d.getTime()) / 1000)

    if (diffSeconds < 60) return '剛剛'
    if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)} 分鐘前`
    if (diffSeconds < 86400) return `${Math.floor(diffSeconds / 3600)} 小時前`
    if (diffSeconds < 604800) return `${Math.floor(diffSeconds / 86400)} 天前`

    return formatDate(d)
}

/**
 * 取得星期幾
 */
export const getWeekday = (date: string | Date): string => {
    const d = typeof date === 'string' ? new Date(date) : date
    const weekdays = ['日', '一', '二', '三', '四', '五', '六']
    return `星期${weekdays[d.getDay()]}`
}

/**
 * 增加天數
 */
export const addDays = (date: string | Date, days: number): Date => {
    const d = typeof date === 'string' ? new Date(date) : new Date(date)
    d.setDate(d.getDate() + days)
    return d
}

/**
 * 檢查日期範圍是否重疊
 */
export const isDateRangeOverlap = (
    start1: string | Date,
    end1: string | Date,
    start2: string | Date,
    end2: string | Date
): boolean => {
    const s1 = typeof start1 === 'string' ? new Date(start1) : start1
    const e1 = typeof end1 === 'string' ? new Date(end1) : end1
    const s2 = typeof start2 === 'string' ? new Date(start2) : start2
    const e2 = typeof end2 === 'string' ? new Date(end2) : end2

    return s1 <= e2 && s2 <= e1
}
