// src/stores/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {AuthUser, Session} from "../types";
import {supabase} from "../config/supabase.ts";
import {STORAGE_KEYS} from "../config/constants.ts";


interface AuthState {
    // 狀態
    user: AuthUser | null
    session: Session | null
    isAuthenticated: boolean
    isLoading: boolean
    error: string | null

    // Actions
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    register: (token: string, password: string) => Promise<void>
    refreshSession: () => Promise<void>
    setUser: (user: AuthUser | null) => void
    setSession: (session: Session | null) => void
    setError: (error: string | null) => void
    clearError: () => void
    checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, _get) => ({
            // 初始狀態
            user: null,
            session: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            // 登入
            login: async (email: string, password: string) => {
                set({ isLoading: true, error: null })
                try {
                    const { data, error } = await supabase.auth.signInWithPassword({
                        email,
                        password,
                    })

                    if (error) throw error

                    if (data.user && data.session) {
                        set({
                            user: data.user as AuthUser,
                            session: data.session as Session,
                            isAuthenticated: true,
                            isLoading: false,
                        })
                    }
                } catch (error) {
                    if(error instanceof Error){
                    set({
                        error: error.message || '登入失敗',
                        isLoading: false,
                        isAuthenticated: false,
                    })
                    }
                    throw error
                }
            },

            // 登出
            logout: async () => {
                set({ isLoading: true })
                try {
                    const { error } = await supabase.auth.signOut()
                    if (error) throw error

                    set({
                        user: null,
                        session: null,
                        isAuthenticated: false,
                        isLoading: false,
                        error: null,
                    })
                } catch (error) {
                    if(error instanceof Error) {
                        set({
                            error: error.message || '登出失敗',
                            isLoading: false,
                        })
                    }
                    throw error
                }
            },

            // 註冊（透過邀請 token）
            register: async (_token: string, _password: string) => {
                set({ isLoading: true, error: null })
                try {
                    // 這裡需要實作註冊邏輯
                    // 1. 驗證 token
                    // 2. 取得邀請資訊
                    // 3. 建立 Auth 使用者
                    // 4. 建立 people 記錄
                    // 詳細實作在 auth.service.ts
                    throw new Error('Register function needs implementation')
                } catch (error) {
                    if(error instanceof Error) {
                        set({
                            error: error.message || '註冊失敗',
                            isLoading: false,
                        })
                    }
                    throw error
                }
            },

            // 刷新 Session
            refreshSession: async () => {
                try {
                    const { data, error } = await supabase.auth.refreshSession()
                    if (error) throw error

                    if (data.session) {
                        set({
                            session: data.session as Session,
                            user: data.session.user as AuthUser,
                            isAuthenticated: true,
                        })
                    }
                } catch (error) {
                    if(error instanceof Error) {
                        console.error('Failed to refresh session:', error.message)
                        set({
                            user: null,
                            session: null,
                            isAuthenticated: false,
                        })
                    }
                }
            },

            // 檢查認證狀態
            checkAuth: async () => {
                set({ isLoading: true })
                try {
                    const { data: { session }, error } = await supabase.auth.getSession()

                    if (error) throw error

                    if (session) {
                        set({
                            user: session.user as AuthUser,
                            session: session as Session,
                            isAuthenticated: true,
                            isLoading: false,
                        })
                    } else {
                        set({
                            user: null,
                            session: null,
                            isAuthenticated: false,
                            isLoading: false,
                        })
                    }
                } catch (error) {
                    if(error instanceof Error) {
                        set({
                            user: null,
                            session: null,
                            isAuthenticated: false,
                            isLoading: false,
                            error: error.message,
                        })
                    }
                }
            },

            // Setters
            setUser: (user) => set({ user }),
            setSession: (session) => set({ session }),
            setError: (error) => set({ error }),
            clearError: () => set({ error: null }),
        }),
        {
            name: STORAGE_KEYS.AUTH_TOKEN,
            partialize: (state) => ({
                user: state.user,
                session: state.session,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
)

// 監聽 Auth 狀態變化
supabase.auth.onAuthStateChange((event, session) => {
    console.log('Auth state changed:', event)

    if (event === 'SIGNED_IN' && session) {
        useAuthStore.setState({
            user: session.user as AuthUser,
            session: session as Session,
            isAuthenticated: true,
        })
    }

    if (event === 'SIGNED_OUT') {
        useAuthStore.setState({
            user: null,
            session: null,
            isAuthenticated: false,
        })
    }

    if (event === 'TOKEN_REFRESHED' && session) {
        useAuthStore.setState({
            session: session as Session,
        })
    }
})
