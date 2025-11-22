// src/pages/admin/DashboardPage.tsx
import { MainLayout } from '../../components/layout'
import { Card } from '../../components/common'
import { Link } from 'react-router'
import { ROUTES } from '../../config/routes'

export const AdminDashboardPage = () => {
    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">系統管理儀表板</h1>

                {/* 統計卡片 */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="bg-primary text-primary-content">
                        <div className="stat">
                            <div className="stat-title text-primary-content/80">總使用者</div>
                            <div className="stat-value">127</div>
                            <div className="stat-desc text-primary-content/60">+3 本週</div>
                        </div>
                    </Card>

                    <Card className="bg-warning text-warning-content">
                        <div className="stat">
                            <div className="stat-title text-warning-content/80">待審核</div>
                            <div className="stat-value">8</div>
                            <div className="stat-desc text-warning-content/60">請假申請</div>
                        </div>
                    </Card>

                    <Card className="bg-info text-info-content">
                        <div className="stat">
                            <div className="stat-title text-info-content/80">今日出勤</div>
                            <div className="stat-value">94%</div>
                            <div className="stat-desc text-info-content/60">全系統</div>
                        </div>
                    </Card>

                    <Card className="bg-success text-success-content">
                        <div className="stat">
                            <div className="stat-title text-success-content/80">活躍邀請</div>
                            <div className="stat-value">5</div>
                            <div className="stat-desc text-success-content/60">待註冊</div>
                        </div>
                    </Card>
                </div>

                {/* 快速功能 */}
                <Card title="系統管理">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <Link to={ROUTES.ADMIN.USERS}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">👤</div>
                                    <div className="mt-2">使用者管理</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.ADMIN.INVITATIONS}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">✉️</div>
                                    <div className="mt-2">邀請管理</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.ADMIN.ORGANIZATION}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">🏢</div>
                                    <div className="mt-2">組織架構</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.ADMIN.SETTINGS}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">⚙️</div>
                                    <div className="mt-2">系統設定</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.ADMIN.AUDIT_LOG}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">📝</div>
                                    <div className="mt-2">審計日誌</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.LEADER.DASHBOARD}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">📊</div>
                                    <div className="mt-2">管理儀表板</div>
                                </div>
                            </button>
                        </Link>
                    </div>
                </Card>
            </div>
        </MainLayout>
    )
}
