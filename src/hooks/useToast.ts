// src/hooks/useToast.ts
import { useNotificationStore } from '../stores'
import type { ToastType } from '../types'

/**
 * Toast 通知 Hook
 */
export const useToast = () => {
    const { addToast, removeToast, clearToasts, success, error, warning, info } =
        useNotificationStore()

    /**
     * 顯示通知
     */
    const show = (type: ToastType, message: string, duration?: number) => {
        addToast(type, message, duration)
    }

    return {
        // 基本方法
        show,
        remove: removeToast,
        clear: clearToasts,

        // 便利方法
        success,
        error,
        warning,
        info,

        // Promise 包裝器 - 用於 async 操作
        promise: async <T,>(
            promise: Promise<T>,
            options: {
                loading?: string
                success?: string | ((data: T) => string)
                error?: string | ((error: Error) => string)
            }
        ): Promise<T> => {
            const loadingId = options.loading
                ? (addToast('info', options.loading), Date.now().toString())
                : null

            try {
                const result = await promise

                if (loadingId) removeToast(loadingId)

                if (options.success) {
                    const message =
                        typeof options.success === 'function'
                            ? options.success(result)
                            : options.success
                    success(message)
                }

                return result
            } catch (err) {
                if (loadingId) removeToast(loadingId)

                const errorMessage =
                    typeof options.error === 'function'
                        ? options.error(err as Error)
                        : options.error || (err as Error).message || '操作失敗'

                error(errorMessage)
                throw err
            }
        },
    }
}
