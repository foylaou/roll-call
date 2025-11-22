// src/components/common/Toast.tsx
import { useEffect } from 'react'
import { useNotificationStore } from '../../stores'
import type { ToastMessage } from '../../types'

const ToastItem = ({ toast }: { toast: ToastMessage }) => {
    const { removeToast } = useNotificationStore()

    useEffect(() => {
        if (toast.duration && toast.id) {
            const timer = setTimeout(() => {
                removeToast(toast.id!)
            }, toast.duration)

            return () => clearTimeout(timer)
        }
    }, [toast.duration, toast.id, removeToast])

    const alertClass = {
        success: 'alert-success',
        error: 'alert-error',
        warning: 'alert-warning',
        info: 'alert-info',
    }[toast.type]

    const icon = {
        success: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current shrink-0 h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        error: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current shrink-0 h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        warning: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current shrink-0 h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
            </svg>
        ),
        info: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="stroke-current shrink-0 h-6 w-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
    }[toast.type]

    return (
        <div className={`alert ${alertClass} shadow-lg mb-2`}>
            {icon}
            <span>{toast.message}</span>
            {toast.id && (
                <button
                    className="btn btn-sm btn-ghost"
                    onClick={() => removeToast(toast.id!)}
                >
                    ✕
                </button>
            )}
        </div>
    )
}

export const Toast = () => {
    const { toasts } = useNotificationStore()

    return (
        <div className="toast toast-top toast-end z-50">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} />
            ))}
        </div>
    )
}
