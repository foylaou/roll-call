// src/pages/leader/DashboardPage.tsx
import { MainLayout } from '../../components/layout'
import { Card } from '../../components/common'
import { useAuth } from '../../hooks'
import { Link } from 'react-router'
import { ROUTES } from '../../config/routes'

export const LeaderDashboardPage = () => {
    const { profile } = useAuth()

    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">管理儀表板</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-info text-info-content">
                        <div className="stat">
                            <div className="stat-title text-info-content/80">今日出席率</div>
                            <div className="stat-value">92%</div>
                            <div className="stat-desc text-info-content/60">團隊成員</div>
                        </div>
                    </Card>

                    <Card className="bg-warning text-warning-content">
                        <div className="stat">
                            <div className="stat-title text-warning-content/80">待審核</div>
                            <div className="stat-value">3</div>
                            <div className="stat-desc text-warning-content/60">請假申請</div>
                        </div>
                    </Card>

                    <Card className="bg-success text-success-content">
                        <div className="stat">
                            <div className="stat-title text-success-content/80">團隊人數</div>
                            <div className="stat-value">25</div>
                            <div className="stat-desc text-success-content/60">
                                {profile?.group_name}
                            </div>
                        </div>
                    </Card>
                </div>

                <Card title="快速功能">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link to={ROUTES.LEADER.TEAM_ROLL_CALL}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">👥</div>
                                    <div className="mt-2">團隊點名</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.LEADER.APPROVAL}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">✅</div>
                                    <div className="mt-2">請假審核</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.LEADER.REPORTS}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">📊</div>
                                    <div className="mt-2">報表</div>
                                </div>
                            </button>
                        </Link>
                        <Link to={ROUTES.SOLDIER.DASHBOARD}>
                            <button className="btn btn-outline btn-block h-24">
                                <div>
                                    <div className="text-3xl">🏠</div>
                                    <div className="mt-2">個人儀表板</div>
                                </div>
                            </button>
                        </Link>
                    </div>
                </Card>
            </div>
        </MainLayout>
    )
}
