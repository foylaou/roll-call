// src/components/layout/MainLayout.tsx
// src/components/layout/MainLayout.tsx
import type {ReactNode} from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Toast } from '../common'

interface MainLayoutProps {
    children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className="min-h-screen bg-base-200">
            <Header />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-6">
                    <div className="max-w-7xl mx-auto">{children}</div>
                </main>
            </div>
            <Toast />
        </div>
    )
}
