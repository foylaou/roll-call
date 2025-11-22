// src/types/auth.types.ts

// 登入請求
export interface LoginRequest {
    email: string
    password: string
}

// 登入回應
export interface LoginResponse {
    user: AuthUser
    session: Session
}

// 註冊請求
export interface RegisterRequest {
    token: string
    password: string
    confirmPassword: string
}

// Session 資訊
export interface Session {
    access_token: string
    refresh_token: string
    expires_at: number
    expires_in: number
    token_type: string
    user: AuthUser
}

// 認證使用者
export interface AuthUser {
    id: string // Supabase Auth UUID
    email: string
    email_confirmed_at?: string
    created_at: string
    updated_at: string
}

// JWT Payload
export interface JwtPayload {
    sub: string // user id
    email: string
    role: string
    exp: number
    iat: number
}

// 密碼重設請求
export interface ResetPasswordRequest {
    email: string
}

// 更新密碼請求
export interface UpdatePasswordRequest {
    oldPassword: string
    newPassword: string
    confirmPassword: string
}
