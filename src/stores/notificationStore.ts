// src/stores/notificationStore.ts
import { create } from 'zustand'
import type {ToastMessage, ToastType} from "../types";
import {TOAST_DURATION} from "../config/constants.ts";


interface NotificationState {
    // 狀態
    toasts: ToastMessage[]

    // Actions
    addToast: (type: ToastType, message: string, duration?: number) => void
    removeToast: (id: string) => void
    clearToasts: () => void

    // 便利方法
    success: (message: string, duration?: number) => void
    error: (message: string, duration?: number) => void
    warning: (message: string, duration?: number) => void
    info: (message: string, duration?: number) => void
}

// 生成唯一 ID
const generateId = () =>
    `toast-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`

export const useNotificationStore = create<NotificationState>((set, get) => ({
    // 初始狀態
    toasts: [],

    // 新增 Toast
    addToast: (type: ToastType, message: string, duration?: number) => {
        const id = generateId()
        const toast: ToastMessage = {
            id,
            type,
            message,
            duration: duration || TOAST_DURATION[type.toUpperCase() as keyof typeof TOAST_DURATION],
        }

        set((state) => ({
            toasts: [...state.toasts, toast],
        }))

        // 自動移除
        if (toast.duration) {
            setTimeout(() => {
                get().removeToast(id)
            }, toast.duration)
        }
    },

    // 移除 Toast
    removeToast: (id: string) => {
        set((state) => ({
            toasts: state.toasts.filter((toast) => toast.id !== id),
        }))
    },

    // 清除所有 Toast
    clearToasts: () => {
        set({ toasts: [] })
    },

    // 便利方法
    success: (message: string, duration?: number) => {
        get().addToast('success', message, duration)
    },

    error: (message: string, duration?: number) => {
        get().addToast('error', message, duration)
    },

    warning: (message: string, duration?: number) => {
        get().addToast('warning', message, duration)
    },

    info: (message: string, duration?: number) => {
        get().addToast('info', message, duration)
    },
}))
