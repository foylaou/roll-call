// src/hooks/usePermission.ts
import { useMemo } from 'react'
import { useUserStore } from '../stores'
import {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isAdmin,
    isLeader,
    isSoldier,
    hasRole,
    hasAnyRole,
    canManageGroupLevel,
    canApproveActivity,
    canViewUser,
    canEditUser,
    PermissionChecker,
} from '../utils'

/**
 * 權限檢查 Hook
 */
export const usePermission = () => {
    const { profile } = useUserStore()

    // 建立 PermissionChecker 實例
    const checker = useMemo(() => new PermissionChecker(profile), [profile])

    return {
        // 基本權限檢查
        hasPermission: (permission: string) => hasPermission(profile, permission),
        hasAnyPermission: (permissions: string[]) =>
            hasAnyPermission(profile, permissions),
        hasAllPermissions: (permissions: string[]) =>
            hasAllPermissions(profile, permissions),

        // 角色檢查
        isAdmin: () => isAdmin(profile),
        isLeader: () => isLeader(profile),
        isSoldier: () => isSoldier(profile),
        hasRole: (roleId: number) => hasRole(profile, roleId),
        hasAnyRole: (roleIds: number[]) => hasAnyRole(profile, roleIds),

        // 管理權限檢查
        canManageGroupLevel: (groupLevel: number) =>
            canManageGroupLevel(profile, groupLevel),
        canApproveActivity: (applicantGroupId: number) =>
            canApproveActivity(profile, applicantGroupId),
        canViewUser: (targetUserId: number) => canViewUser(profile, targetUserId),
        canEditUser: (targetUserId: number) => canEditUser(profile, targetUserId),

        // 權限檢查器實例
        checker,

        // 使用者資料
        profile,
        roleId: profile?.role_id,
        roleName: profile?.role_name,
        permissions: profile?.permissions || [],
    }
}
