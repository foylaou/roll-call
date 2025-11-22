// src/hooks/useAuth.ts
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuthStore, useUserStore, useNotificationStore } from '../stores'
import { authService, userService } from '../services'
import { ROUTES } from '../config/routes'
import type { LoginRequest, RegisterRequest } from '../types'

/**
 * 認證 Hook
 */
export const useAuth = () => {
    const navigate = useNavigate()
    const authStore = useAuthStore()
    const userStore = useUserStore()
    const notification = useNotificationStore()

    const {
        user,
        session,
        isAuthenticated,
        isLoading,
        error,
        login: authLogin,
        logout: authLogout,
        checkAuth,
    } = authStore

    /**
     * 登入
     */
    const login = async (credentials: LoginRequest) => {
        try {
            await authLogin(credentials.email, credentials.password)

            // 取得使用者資料
            const profileResponse = await userService.getProfile()

            if (profileResponse.success && profileResponse.data) {
                userStore.setProfile(profileResponse.data)

                notification.success('登入成功')

                // 根據角色導向不同頁面
                const defaultRoute = ROUTES.SOLDIER.DASHBOARD
                if (profileResponse.data.role_id === 6) {
                    navigate(ROUTES.ADMIN.DASHBOARD)
                } else if (profileResponse.data.role_id >= 2 && profileResponse.data.role_id <= 5) {
                    navigate(ROUTES.LEADER.DASHBOARD)
                } else {
                    navigate(defaultRoute)
                }
            }
        } catch (error) {
            if (error instanceof Error) {
                notification.error(error.message || '登入失敗')
            }
            throw error
        }
    }

    /**
     * 登出
     */
    const logout = async () => {
        try {
            await authLogout()
            userStore.clearProfile()
            notification.success('已登出')
            navigate(ROUTES.AUTH.LOGIN)
        } catch (error) {
            if (error instanceof Error) {
                notification.error(error.message || '登出失敗')
            }
        }
    }

    /**
     * 註冊
     */
    const register = async (request: RegisterRequest) => {
        try {
            const response = await authService.register(request)

            if (!response.success) {
                throw new Error(response.error?.toString() || '註冊失敗')
            }

            notification.success('註冊成功，請登入')
            navigate(ROUTES.AUTH.LOGIN)
        } catch (error) {
            if (error instanceof Error) {
                notification.error(error.message || '註冊失敗')
            }
            throw error
        }
    }

    /**
     * 重設密碼
     */
    const resetPassword = async (email: string) => {
        try {
            const response = await authService.resetPassword(email)

            if (!response.success) {
                throw new Error(response.error?.toString() || '重設密碼失敗')
            }

            notification.success('重設密碼連結已發送至您的信箱')
        } catch (error) {
            if (error instanceof Error) {
                notification.error(error.message || '重設密碼失敗')
            }
            throw error
        }
    }

    /**
     * 初始化時檢查認證狀態
     */
    useEffect(() => {
        checkAuth()
    }, [])

    /**
     * 當使用者登入後取得個人資料
     */
    useEffect(() => {
        if (isAuthenticated && user && !userStore.profile) {
            userService.getProfile().then((response) => {
                if (response.success && response.data) {
                    userStore.setProfile(response.data)
                }
            })
        }
    }, [isAuthenticated, user])

    return {
        user,
        session,
        isAuthenticated,
        isLoading,
        error,
        profile: userStore.profile,
        login,
        logout,
        register,
        resetPassword,
    }
}
