// src/App.tsx
import { Routes, Route, Navigate } from 'react-router'
import { useAuth } from './hooks'
import { ROUTES, getDefaultRoute } from "./config/routes"
import { ErrorBoundary, Loading } from './components/common'
import { ProtectedRoute } from './components/auth'

// Pages - Auth

import {ForgotPasswordPage, LoginPage, RegisterPage} from './pages/auth'

// Pages - Soldier
import { SoldierDashboardPage } from './pages/soldier/DashboardPage'
import { RollCallPage } from './pages/soldier/RollCallPage'
import { ActivityPage } from './pages/soldier/ActivityPage'
import { HistoryPage } from './pages/soldier/HistoryPage'
import { ProfilePage } from './pages/soldier/ProfilePage'

// Pages - Leader
import { LeaderDashboardPage } from './pages/leader/DashboardPage'
import { TeamRollCallPage } from './pages/leader/TeamRollCallPage'
import { ApprovalPage } from './pages/leader/ApprovalPage'
import { ReportsPage } from './pages/leader/ReportsPage'

// Pages - Admin
import { AdminDashboardPage } from './pages/admin/DashboardPage'
import { UserManagementPage } from './pages/admin/UserManagementPage'
import { InvitationPage } from './pages/admin/InvitationPage'
import { OrganizationPage } from './pages/admin/OrganizationPage'
import { SystemSettingsPage } from './pages/admin/SystemSettingsPage'
import { AuditLogPage } from './pages/admin/AuditLogPage'
// Pages - Error
import { NotFoundPage } from './pages/NotFoundPage'
import { UnauthorizedPage } from './pages/UnauthorizedPage'

interface RootRedirectProps {
    isAuthenticated: boolean;
    isLoading: boolean;
    profile: { role_id: number } | null;
}

const RootRedirect = ({ isAuthenticated, isLoading, profile }: RootRedirectProps) => {
    if (isLoading) {
        return <Loading fullScreen text="載入中..." />
    }

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH.LOGIN} replace />
    }

    if (profile) {
        const defaultRoute = getDefaultRoute(profile.role_id)
        return <Navigate to={defaultRoute} replace />
    }

    return <Navigate to={ROUTES.SOLDIER.DASHBOARD} replace />
}

function App() {
    const { isAuthenticated, isLoading, profile } = useAuth()
    return (
        <ErrorBoundary>
            <Routes>
                {/* 根路徑 */}
                <Route path={ROUTES.ROOT} element={<RootRedirect isAuthenticated={isAuthenticated} isLoading={isLoading} profile={profile} />} />

                {/* 認證相關路由 */}
                <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />
                <Route path={ROUTES.AUTH.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />

                {/* 士兵路由 */}
                <Route
                    path={ROUTES.SOLDIER.DASHBOARD}
                    element={
                        <ProtectedRoute>
                            <SoldierDashboardPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.SOLDIER.ROLL_CALL}
                    element={
                        <ProtectedRoute>
                            <RollCallPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.SOLDIER.ACTIVITY}
                    element={
                        <ProtectedRoute>
                            <ActivityPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.SOLDIER.HISTORY}
                    element={
                        <ProtectedRoute>
                            <HistoryPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.SOLDIER.PROFILE}
                    element={
                        <ProtectedRoute>
                            <ProfilePage />
                        </ProtectedRoute>
                    }
                />

                {/* 管理階層路由 */}
                <Route
                    path={ROUTES.LEADER.DASHBOARD}
                    element={
                        <ProtectedRoute requireLeader>
                            <LeaderDashboardPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.LEADER.TEAM_ROLL_CALL}
                    element={
                        <ProtectedRoute requireLeader>
                            <TeamRollCallPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.LEADER.APPROVAL}
                    element={
                        <ProtectedRoute requireLeader>
                            <ApprovalPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.LEADER.REPORTS}
                    element={
                        <ProtectedRoute requireLeader>
                            <ReportsPage />
                        </ProtectedRoute>
                    }
                />

                {/* 系統管理員路由 */}
                <Route
                    path={ROUTES.ADMIN.DASHBOARD}
                    element={
                        <ProtectedRoute requireAdmin>
                            <AdminDashboardPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.ADMIN.USERS}
                    element={
                        <ProtectedRoute requireAdmin>
                            <UserManagementPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.ADMIN.INVITATIONS}
                    element={
                        <ProtectedRoute requireAdmin>
                            <InvitationPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.ADMIN.ORGANIZATION}
                    element={
                        <ProtectedRoute requireAdmin>
                            <OrganizationPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.ADMIN.SETTINGS}
                    element={
                        <ProtectedRoute requireAdmin>
                            <SystemSettingsPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.ADMIN.AUDIT_LOG}
                    element={
                        <ProtectedRoute requireAdmin>
                            <AuditLogPage />
                        </ProtectedRoute>
                    }
                />

                {/* 錯誤頁面 */}
                <Route path={ROUTES.ERROR.UNAUTHORIZED} element={<UnauthorizedPage />} />
                <Route path={ROUTES.ERROR.NOT_FOUND} element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </ErrorBoundary>
    )
}

export default App
