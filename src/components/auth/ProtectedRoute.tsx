// src/components/auth/ProtectedRoute.tsx
// src/components/auth/ProtectedRoute.tsx
import type {ReactNode} from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth, usePermission } from '../../hooks'
import { ROUTES } from '../../config/routes'
import { Loading } from '../common'

interface ProtectedRouteProps {
    children: ReactNode
    requiredPermission?: string
    requiredRole?: number
    requireAdmin?: boolean
    requireLeader?: boolean
}

export const ProtectedRoute = ({
                                   children,
                                   requiredPermission,
                                   requiredRole,
                                   requireAdmin = false,
                                   requireLeader = false,
                               }: ProtectedRouteProps) => {
    const location = useLocation()
    const { isAuthenticated, isLoading: authLoading, profile } = useAuth()
    const { hasPermission, hasRole, isAdmin, isLeader } = usePermission()

    // 載入中
    if (authLoading) {
        return <Loading fullScreen text="驗證中..." />
    }

    // 未登入，導向登入頁
    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH.LOGIN} state={{ from: location }} replace />
    }

    // 等待 profile 載入
    if (!profile) {
        return <Loading fullScreen text="載入使用者資料..." />
    }

    // 檢查管理員權限
    if (requireAdmin && !isAdmin()) {
        return <Navigate to={ROUTES.ERROR.UNAUTHORIZED} replace />
    }

    // 檢查管理階層權限
    if (requireLeader && !isLeader() && !isAdmin()) {
        return <Navigate to={ROUTES.ERROR.UNAUTHORIZED} replace />
    }

    // 檢查特定權限
    if (requiredPermission && !hasPermission(requiredPermission)) {
        return <Navigate to={ROUTES.ERROR.UNAUTHORIZED} replace />
    }

    // 檢查特定角色
    if (requiredRole !== undefined && !hasRole(requiredRole)) {
        return <Navigate to={ROUTES.ERROR.UNAUTHORIZED} replace />
    }

    return <>{children}</>
}
