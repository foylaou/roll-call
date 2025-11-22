// src/utils/permission.ts
import { ROLE_IDS } from '../config/constants'
import type { UserProfile } from '../types'

/**
 * 檢查使用者是否擁有特定權限
 */
export const hasPermission = (
    userProfile: UserProfile | null,
    permission: string
): boolean => {
    if (!userProfile) return false

    const permissions = userProfile.permissions || []

    // 系統管理員擁有所有權限
    if (permissions.includes('admin_full_access')) {
        return true
    }

    return permissions.includes(permission)
}

/**
 * 檢查使用者是否擁有任一權限
 */
export const hasAnyPermission = (
    userProfile: UserProfile | null,
    permissions: string[]
): boolean => {
    if (!userProfile) return false

    return permissions.some((permission) =>
        hasPermission(userProfile, permission)
    )
}

/**
 * 檢查使用者是否擁有所有權限
 */
export const hasAllPermissions = (
    userProfile: UserProfile | null,
    permissions: string[]
): boolean => {
    if (!userProfile) return false

    return permissions.every((permission) =>
        hasPermission(userProfile, permission)
    )
}

/**
 * 檢查是否為系統管理員
 */
export const isAdmin = (userProfile: UserProfile | null): boolean => {
    return userProfile?.role_id === ROLE_IDS.ADMIN
}

/**
 * 檢查是否為管理階層（值星、排長、連長、營長）
 */
export const isLeader = (userProfile: UserProfile | null): boolean => {
    if (!userProfile) return false

    return (
        userProfile.role_id >= ROLE_IDS.DUTY_OFFICER &&
        userProfile.role_id <= ROLE_IDS.BATTALION_LEADER
    )
}

/**
 * 檢查是否為一般士兵
 */
export const isSoldier = (userProfile: UserProfile | null): boolean => {
    return userProfile?.role_id === ROLE_IDS.SOLDIER
}

/**
 * 檢查是否為特定角色
 */
export const hasRole = (
    userProfile: UserProfile | null,
    roleId: number
): boolean => {
    return userProfile?.role_id === roleId
}

/**
 * 檢查是否為特定角色之一
 */
export const hasAnyRole = (
    userProfile: UserProfile | null,
    roleIds: number[]
): boolean => {
    if (!userProfile) return false

    return roleIds.includes(userProfile.role_id)
}

/**
 * 檢查角色層級是否大於等於指定角色
 * （數字越大，權限越高）
 */
export const hasRoleLevel = (
    userProfile: UserProfile | null,
    minRoleId: number
): boolean => {
    if (!userProfile) return false

    return userProfile.role_id >= minRoleId
}

/**
 * 取得使用者可管理的排組層級
 * @returns 可管理的最高層級，-1 表示無管理權限
 */
export const getManageableGroupLevel = (
    userProfile: UserProfile | null
): number => {
    if (!userProfile) return -1

    switch (userProfile.role_id) {
        case ROLE_IDS.ADMIN:
            return 999 // 管理員可管理所有層級
        case ROLE_IDS.BATTALION_LEADER:
            return 0 // 營級
        case ROLE_IDS.COMPANY_LEADER:
            return 1 // 連級
        case ROLE_IDS.PLATOON_LEADER:
            return 2 // 排級
        case ROLE_IDS.DUTY_OFFICER:
            return 3 // 班級
        case ROLE_IDS.SOLDIER:
        default:
            return -1 // 無管理權限
    }
}

/**
 * 檢查是否可以管理指定排組層級
 */
export const canManageGroupLevel = (
    userProfile: UserProfile | null,
    groupLevel: number
): boolean => {
    const manageableLevel = getManageableGroupLevel(userProfile)
    if (manageableLevel === -1) return false
    if (manageableLevel === 999) return true // 管理員

    return groupLevel >= manageableLevel
}

/**
 * 檢查是否可以審核請假（根據申請人的排組）
 */
export const canApproveActivity = (
    userProfile: UserProfile | null,
    applicantGroupId: number
): boolean => {
    if (!userProfile) return false

    // 系統管理員可以審核所有請假
    if (isAdmin(userProfile)) return true

    // 管理階層只能審核自己排組及下層排組的請假
    if (isLeader(userProfile)) {
        // 這裡需要實際的排組層級資料來判斷
        // 簡化版本：只允許審核同一排組
        return userProfile.group_id === applicantGroupId
    }

    return false
}

/**
 * 檢查是否可以查看該使用者的資料
 */
export const canViewUser = (
    userProfile: UserProfile | null,
    targetUserId: number
): boolean => {
    if (!userProfile) return false

    // 可以查看自己的資料
    if (userProfile.id === targetUserId) return true

    // 管理員可以查看所有人
    if (isAdmin(userProfile)) return true

    // 管理階層可以查看同排組及下層排組的人
    // 這裡需要實際的排組資料來判斷
    return isLeader(userProfile)
}

/**
 * 檢查是否可以編輯該使用者的資料
 */
export const canEditUser = (
    userProfile: UserProfile | null,
    targetUserId: number
): boolean => {
    if (!userProfile) return false

    // 可以編輯自己的基本資料
    if (userProfile.id === targetUserId) return true

    // 只有管理員可以編輯其他人的資料
    return isAdmin(userProfile)
}

/**
 * 檢查是否可以變更使用者角色
 */
export const canChangeUserRole = (
    userProfile: UserProfile | null
): boolean => {
    return isAdmin(userProfile)
}

/**
 * 檢查是否可以發送邀請
 */
export const canSendInvitation = (
    userProfile: UserProfile | null
): boolean => {
    return hasPermission(userProfile, 'send_invitations')
}

/**
 * 檢查是否可以查看審計日誌
 */
export const canViewAuditLog = (
    userProfile: UserProfile | null
): boolean => {
    return hasPermission(userProfile, 'view_audit_logs')
}

/**
 * 檢查是否可以管理系統設定
 */
export const canManageSettings = (
    userProfile: UserProfile | null
): boolean => {
    return hasPermission(userProfile, 'manage_system_settings')
}

/**
 * 權限檢查輔助類別
 */
export class PermissionChecker {
    constructor(private userProfile: UserProfile | null) {}

    has(permission: string): boolean {
        return hasPermission(this.userProfile, permission)
    }

    hasAny(permissions: string[]): boolean {
        return hasAnyPermission(this.userProfile, permissions)
    }

    hasAll(permissions: string[]): boolean {
        return hasAllPermissions(this.userProfile, permissions)
    }

    isAdmin(): boolean {
        return isAdmin(this.userProfile)
    }

    isLeader(): boolean {
        return isLeader(this.userProfile)
    }

    isSoldier(): boolean {
        return isSoldier(this.userProfile)
    }

    hasRole(roleId: number): boolean {
        return hasRole(this.userProfile, roleId)
    }

    canManageGroup(groupLevel: number): boolean {
        return canManageGroupLevel(this.userProfile, groupLevel)
    }

    canApprove(applicantGroupId: number): boolean {
        return canApproveActivity(this.userProfile, applicantGroupId)
    }

    canViewUser(targetUserId: number): boolean {
        return canViewUser(this.userProfile, targetUserId)
    }

    canEditUser(targetUserId: number): boolean {
        return canEditUser(this.userProfile, targetUserId)
    }
}
