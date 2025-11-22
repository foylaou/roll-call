// src/components/common/Modal.tsx
import {type ReactNode, useEffect } from 'react'

interface ModalProps {
    isOpen: boolean
    onClose: () => void
    title?: string
    children: ReactNode
    footer?: ReactNode
    size?: 'sm' | 'md' | 'lg' | 'xl'
    closeOnBackdrop?: boolean
}

export const Modal = ({
                          isOpen,
                          onClose,
                          title,
                          children,
                          footer,
                          size = 'md',
                          closeOnBackdrop = true,
                      }: ModalProps) => {
    const sizeClass = {
        sm: 'max-w-sm',
        md: 'max-w-2xl',
        lg: 'max-w-4xl',
        xl: 'max-w-6xl',
    }[size]

    // ESC 鍵關閉
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }

        window.addEventListener('keydown', handleEsc)
        return () => window.removeEventListener('keydown', handleEsc)
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
        <div className="modal modal-open">
            <div
                className="modal-backdrop"
                onClick={closeOnBackdrop ? onClose : undefined}
            />
            <div className={`modal-box ${sizeClass} relative`}>
                {/* 關閉按鈕 */}
                <button
                    className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                    onClick={onClose}
                >
                    ✕
                </button>

                {/* 標題 */}
                {title && <h3 className="font-bold text-lg mb-4">{title}</h3>}

                {/* 內容 */}
                <div className="py-4">{children}</div>

                {/* 底部按鈕 */}
                {footer && <div className="modal-action">{footer}</div>}
            </div>
        </div>
    )
}
