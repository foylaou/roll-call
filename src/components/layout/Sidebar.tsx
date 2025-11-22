// src/components/layout/Sidebar.tsx
import { Link, useLocation } from 'react-router'
import { usePermission } from '../../hooks'
import { ROUTES } from '../../config/routes'

export const Sidebar = () => {
    const location = useLocation()
    const { isAdmin, isLeader } = usePermission()

    const isActive = (path: string) => {
        return location.pathname === path || location.pathname.startsWith(path + '/')
    }

    const menuItems = [
        // 一般士兵選單
        {
            title: '士兵功能',
            visible: true,
            items: [
                {
                    icon: '🏠',
                    label: '儀表板',
                    path: ROUTES.SOLDIER.DASHBOARD,
                    visible: true,
                },
                {
                    icon: '✓',
                    label: '點名回報',
                    path: ROUTES.SOLDIER.ROLL_CALL,
                    visible: true,
                },
                {
                    icon: '📋',
                    label: '請假申請',
                    path: ROUTES.SOLDIER.ACTIVITY,
                    visible: true,
                },
                {
                    icon: '📊',
                    label: '歷史記錄',
                    path: ROUTES.SOLDIER.HISTORY,
                    visible: true,
                },
            ],
        },
        // 管理階層選單
        {
            title: '管理功能',
            visible: isLeader() || isAdmin(),
            items: [
                {
                    icon: '👥',
                    label: '團隊點名',
                    path: ROUTES.LEADER.TEAM_ROLL_CALL,
                    visible: isLeader() || isAdmin(),
                },
                {
                    icon: '✅',
                    label: '請假審核',
                    path: ROUTES.LEADER.APPROVAL,
                    visible: isLeader() || isAdmin(),
                },
                {
                    icon: '📈',
                    label: '報表',
                    path: ROUTES.LEADER.REPORTS,
                    visible: isLeader() || isAdmin(),
                },
            ],
        },
        // 系統管理員選單
        {
            title: '系統管理',
            visible: isAdmin(),
            items: [
                {
                    icon: '👤',
                    label: '使用者管理',
                    path: ROUTES.ADMIN.USERS,
                    visible: isAdmin(),
                },
                {
                    icon: '✉️',
                    label: '邀請管理',
                    path: ROUTES.ADMIN.INVITATIONS,
                    visible: isAdmin(),
                },
                {
                    icon: '🏢',
                    label: '組織架構',
                    path: ROUTES.ADMIN.ORGANIZATION,
                    visible: isAdmin(),
                },
                {
                    icon: '⚙️',
                    label: '系統設定',
                    path: ROUTES.ADMIN.SETTINGS,
                    visible: isAdmin(),
                },
                {
                    icon: '📝',
                    label: '審計日誌',
                    path: ROUTES.ADMIN.AUDIT_LOG,
                    visible: isAdmin(),
                },
            ],
        },
    ]

    return (
        <aside className="w-64 bg-base-200 min-h-screen p-4">
            <ul className="menu">
                {menuItems.map(
                    (section, sectionIndex) =>
                        section.visible && (
                            <li key={sectionIndex}>
                                {section.title && (
                                    <h2 className="menu-title">{section.title}</h2>
                                )}
                                <ul>
                                    {section.items.map(
                                        (item, itemIndex) =>
                                            item.visible && (
                                                <li key={itemIndex}>
                                                    <Link
                                                        to={item.path}
                                                        className={isActive(item.path) ? 'active' : ''}
                                                    >
                                                        <span className="text-lg">{item.icon}</span>
                                                        {item.label}
                                                    </Link>
                                                </li>
                                            )
                                    )}
                                </ul>
                            </li>
                        )
                )}
            </ul>
        </aside>
    )
}
