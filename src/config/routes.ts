// src/config/routes.ts

export const ROUTES = {
    // 根路徑
    ROOT: '/',

    // 認證相關
    AUTH: {
        LOGIN: '/login',
        REGISTER: '/register',
        FORGOT_PASSWORD: '/forgot-password',
    },

    // 一般官兵路由
    SOLDIER: {
        ROOT: '/soldier',
        DASHBOARD: '/soldier/dashboard',
        ROLL_CALL: '/soldier/roll-call',
        ACTIVITY: '/soldier/activity',
        HISTORY: '/soldier/history',
        PROFILE: '/soldier/profile',
    },

    // 管理階層路由
    LEADER: {
        ROOT: '/leader',
        DASHBOARD: '/leader/dashboard',
        TEAM_ROLL_CALL: '/leader/team-roll-call',
        APPROVAL: '/leader/approval',
        REPORTS: '/leader/reports',
        TEAM: '/leader/team',
    },

    // 系統管理員路由
    ADMIN: {
        ROOT: '/admin',
        DASHBOARD: '/admin/dashboard',
        USERS: '/admin/users',
        INVITATIONS: '/admin/invitations',
        ORGANIZATION: '/admin/organization',
        SETTINGS: '/admin/settings',
        AUDIT_LOG: '/admin/audit-log',
    },

    // 錯誤頁面
    ERROR: {
        NOT_FOUND: '/404',
        UNAUTHORIZED: '/403',
    },
} as const

// 取得預設首頁（根據角色）
export const getDefaultRoute = (roleId: number): string => {
    switch (roleId) {
        case 6: // 系統管理員
            return ROUTES.ADMIN.DASHBOARD
        case 5: // 營長
        case 4: // 連長
        case 3: // 排長
        case 2: // 值星
            return ROUTES.LEADER.DASHBOARD
        case 1: // 一般回報人員
        default:
            return ROUTES.SOLDIER.DASHBOARD
    }
}

// 檢查路由是否需要認證
export const isAuthRoute = (path: string): boolean => {
    return (Object.values(ROUTES.AUTH) as string[]).includes(path)
}

// 檢查路由是否需要管理員權限
export const isAdminRoute = (path: string): boolean => {
    return path.startsWith(ROUTES.ADMIN.ROOT)
}

// 檢查路由是否需要管理階層權限
export const isLeaderRoute = (path: string): boolean => {
    return path.startsWith(ROUTES.LEADER.ROOT)
}
