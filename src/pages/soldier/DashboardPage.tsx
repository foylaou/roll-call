// src/pages/soldier/DashboardPage.tsx
import { Link } from 'react-router'
import { MainLayout } from '../../components/layout'
import { Card, Badge, Loading } from '../../components/common'
import { useAuth, useRollCall, useActivity } from '../../hooks'
import { ROUTES } from '../../config/routes'
import { formatDate, getToday } from '../../utils'

export const SoldierDashboardPage = () => {
    const { profile } = useAuth()
    const { todayRollCalls, isLoading: rollCallLoading } = useRollCall()
    const { myActivities, isLoading: activityLoading } = useActivity()

    const today = getToday()
    const pendingActivities = myActivities.filter((a) => a.status === '待審核')
    const recentActivities = myActivities.slice(0, 5)

    if (rollCallLoading || activityLoading) {
        return (
            <MainLayout>
                <Loading />
            </MainLayout>
        )
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                {/* 歡迎區 */}
                <div>
                    <h1 className="text-3xl font-bold">
                        歡迎回來，{profile?.name || '使用者'}
                    </h1>
                    <p className="text-base-content/60">
                        {profile?.rank_name} | {profile?.group_name}
                    </p>
                </div>

                {/* 統計卡片 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-primary text-primary-content">
                        <div className="stat">
                            <div className="stat-title text-primary-content/80">今日點名</div>
                            <div className="stat-value">{todayRollCalls.length}</div>
                            <div className="stat-desc text-primary-content/60">
                                {today}
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-warning text-warning-content">
                        <div className="stat">
                            <div className="stat-title text-warning-content/80">待審核</div>
                            <div className="stat-value">{pendingActivities.length}</div>
                            <div className="stat-desc text-warning-content/60">
                                請假申請
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-success text-success-content">
                        <div className="stat">
                            <div className="stat-title text-success-content/80">本月出勤</div>
                            <div className="stat-value">95%</div>
                            <div className="stat-desc text-success-content/60">
                                出席率
                            </div>
                        </div>
                    </Card>
                </div>

                {/* 今日點名狀態 */}
                <Card title="今日點名狀態">
                    {todayRollCalls.length === 0 ? (
                        <div className="text-center py-8 text-base-content/60">
                            今日尚無點名記錄
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {todayRollCalls.map((record) => (
                                <div
                                    key={record.id}
                                    className="flex justify-between items-center p-3 bg-base-200 rounded-lg"
                                >
                                    <div>
                                        <p className="font-semibold">
                                            {record.roll_call_time_name}
                                        </p>
                                        {record.reason && (
                                            <p className="text-sm text-base-content/60">
                                                {record.reason}
                                            </p>
                                        )}
                                    </div>
                                    <Badge variant="success">{record.status}</Badge>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="mt-4">
                        <Link to={ROUTES.SOLDIER.ROLL_CALL}>
                            <button className="btn btn-primary btn-sm">前往點名</button>
                        </Link>
                    </div>
                </Card>

                {/* 最近申請 */}
                <Card title="最近的請假申請">
                    {recentActivities.length === 0 ? (
                        <div className="text-center py-8 text-base-content/60">
                            尚無申請記錄
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {recentActivities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="flex justify-between items-center p-3 bg-base-200 rounded-lg"
                                >
                                    <div>
                                        <p className="font-semibold">{activity.activity_type_name}</p>
                                        <p className="text-sm text-base-content/60">
                                            {formatDate(activity.date_from)} ~{' '}
                                            {formatDate(activity.date_to)}
                                        </p>
                                    </div>
                                    <Badge
                                        variant={
                                            activity.status === '已核准'
                                                ? 'success'
                                                : activity.status === '待審核'
                                                    ? 'warning'
                                                    : 'error'
                                        }
                                    >
                                        {activity.status}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="mt-4">
                        <Link to={ROUTES.SOLDIER.ACTIVITY}>
                            <button className="btn btn-primary btn-sm">申請請假</button>
                        </Link>
                    </div>
                </Card>

                {/* 快速連結 */}
                <Card title="快速連結">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link to={ROUTES.SOLDIER.ROLL_CALL}>
                            <button className="btn btn-outline btn-block">
                                <span className="text-2xl">✓</span>
                                <br />
                                點名回報
                            </button>
                        </Link>
                        <Link to={ROUTES.SOLDIER.ACTIVITY}>
                            <button className="btn btn-outline btn-block">
                                <span className="text-2xl">📋</span>
                                <br />
                                請假申請
                            </button>
                        </Link>
                        <Link to={ROUTES.SOLDIER.HISTORY}>
                            <button className="btn btn-outline btn-block">
                                <span className="text-2xl">📊</span>
                                <br />
                                歷史記錄
                            </button>
                        </Link>
                        <Link to={ROUTES.SOLDIER.PROFILE}>
                            <button className="btn btn-outline btn-block">
                                <span className="text-2xl">👤</span>
                                <br />
                                個人資料
                            </button>
                        </Link>
                    </div>
                </Card>
            </div>
        </MainLayout>
    )
}
