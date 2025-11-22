// src/stores/userStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {UpdateProfileRequest, UserProfile} from "../types";
import {STORAGE_KEYS} from "../config/constants.ts";


interface UserState {
    // 狀態
    profile: UserProfile | null
    permissions: string[]
    isLoading: boolean
    error: string | null

    // Actions
    fetchProfile: () => Promise<void>
    updateProfile: (data: UpdateProfileRequest) => Promise<void>
    setProfile: (profile: UserProfile | null) => void
    setPermissions: (permissions: string[]) => void
    clearProfile: () => void
    hasPermission: (permission: string) => boolean
    isAdmin: () => boolean
    isLeader: () => boolean
    isSoldier: () => boolean
}

export const useUserStore = create<UserState>()(
    persist(
        (set, get) => ({
            // 初始狀態
            profile: null,
            permissions: [],
            isLoading: false,
            error: null,

            // 取得使用者資料
            fetchProfile: async () => {
                set({ isLoading: true, error: null })
                try {
                    // 實際 API 呼叫會在 service 層實作
                    // const profile = await userService.getProfile()
                    // set({ profile, permissions: profile.permissions || [], isLoading: false })

                    // 暫時拋出錯誤，等待 service 實作
                    throw new Error('fetchProfile needs implementation in service layer')
                } catch (error) {
                    if(error instanceof Error) {
                        set({
                            error: error.message || '取得使用者資料失敗',
                            isLoading: false,
                        })
                    }
                    throw error
                }
            },

            // 更新使用者資料
            updateProfile: async (_data: UpdateProfileRequest) => {
                set({ isLoading: true, error: null })
                try {
                    // 實際 API 呼叫會在 service 層實作
                    // const updatedProfile = await userService.updateProfile(data)
                    // set({ profile: updatedProfile, isLoading: false })

                    throw new Error('updateProfile needs implementation in service layer')
                } catch (error) {
                    if(error instanceof Error) {
                        set({
                            error: error.message || '更新使用者資料失敗',
                            isLoading: false,
                        })
                    }
                    throw error
                }
            },

            // 設定使用者資料
            setProfile: (profile) => {
                set({
                    profile,
                    permissions: profile?.permissions || [],
                })
            },

            // 設定權限
            setPermissions: (permissions) => set({ permissions }),

            // 清除使用者資料
            clearProfile: () => {
                set({
                    profile: null,
                    permissions: [],
                    error: null,
                })
            },

            // 檢查是否擁有特定權限
            hasPermission: (permission: string) => {
                const { permissions } = get()
                return permissions.includes(permission) || permissions.includes('admin_full_access')
            },

            // 檢查是否為管理員
            isAdmin: () => {
                const { profile } = get()
                return profile?.role_id === 6 // 系統管理員
            },

            // 檢查是否為管理階層（值星、排長、連長、營長）
            isLeader: () => {
                const { profile } = get()
                return profile?.role_id ? profile.role_id >= 2 && profile.role_id <= 5 : false
            },

            // 檢查是否為一般士兵
            isSoldier: () => {
                const { profile } = get()
                return profile?.role_id === 1
            },
        }),
        {
            name: STORAGE_KEYS.USER_INFO,
            partialize: (state) => ({
                profile: state.profile,
                permissions: state.permissions,
            }),
        }
    )
)
