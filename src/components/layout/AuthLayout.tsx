// src/components/layout/AuthLayout.tsx
// src/components/layout/AuthLayout.tsx
import type {ReactNode} from 'react'
import { Toast } from '../common'

interface AuthLayoutProps {
    children: ReactNode
    title?: string
    subtitle?: string
}

export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo / 標題區 */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-primary mb-2">
                        軍用點名系統
                    </h1>
                    {title && <h2 className="text-2xl font-semibold mb-2">{title}</h2>}
                    {subtitle && (
                        <p className="text-base-content/60">{subtitle}</p>
                    )}
                </div>

                {/* 主要內容卡片 */}
                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">{children}</div>
                </div>

                {/* 底部資訊 */}
                <div className="text-center mt-4 text-sm text-base-content/60">
                    <p>© 2025 軍用點名系統. All rights reserved.</p>
                </div>
            </div>
            <Toast />
        </div>
    )
}
