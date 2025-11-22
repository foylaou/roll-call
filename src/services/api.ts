// src/services/api.ts
import { supabase } from '../config/supabase'
import type {ApiError, ApiResponse} from '../types'
import type {PostgrestError} from "@supabase/supabase-js";

/**
 * 輔助函式：判斷是否為 PostgrestError (它包含 code 和 details 字串)
 */
function isPostgrestError(error: unknown): error is PostgrestError {
    return (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        'details' in error &&
        'hint' in error // PostgrestError 特有的欄位
    );
}

/**
 * 處理 Supabase 錯誤
 * * 修改重點：
 * 1. 輸入型別改為 unknown 或 SupabaseKnownError (因為這是我們收到的原始錯誤)
 * 2. 回傳型別明確指定為 ApiError
 */
export function handleSupabaseError(error: unknown): ApiError {
    // 1. 預設錯誤 (Fallback)
    const fallbackError: ApiError = {
        message: '發生未預期的錯誤',
        code: 'UNKNOWN_ERROR',
        details: undefined,
    };

    if (!error) return fallbackError;

    // 2. 處理 PostgrestError (資料庫錯誤)
    if (isPostgrestError(error)) {
        return {
            message: error.message,
            code: error.code,

            details: undefined,
        };
    }

    // 3. 處理 AuthError 或一般 Error
    if (error instanceof Error || (typeof error === 'object' && 'message' in error)) {
        const err = error as PostgrestError ; // 暫時斷言以存取屬性
        return {
            message: err.message || fallbackError.message,
            code: err.code || fallbackError.code,
            details: undefined,
        };
    }

    return fallbackError;
}
/**
 * 取得當前登入使用者的 People ID
 */
export const getCurrentPeopleId = async (): Promise<number> => {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        throw new Error('未登入')
    }

    const { data, error } = await supabase
        .from('people')
        .select('id')
        .eq('auth_user_id', user.id)
        .single()

    if (error) throw error
    if (!data) throw new Error('找不到使用者資料')

    return data.id
}

/**
 * 取得當前登入使用者的完整資訊
 */
export const getCurrentUserInfo = async () => {
    const { data, error } = await supabase
        .rpc('get_current_user_info')

    if (error) throw error
    if (!data || data.length === 0) throw new Error('找不到使用者資料')

    return data[0]
}

/**
 * 檢查使用者權限
 */
export const checkPermission = async (permission: string): Promise<boolean> => {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return false

    const { data, error } = await supabase
        .rpc('has_permission', {
            user_id: user.id,
            required_permission: permission,
        })

    if (error) {
        console.error('Check permission error:', error)
        return false
    }

    return data || false
}
/**
 * 統一回傳格式包裝器
 * T: 資料的型別
 */
export function wrapResponse<T>(
    data: T | null | undefined,
    error: unknown = null
): ApiResponse<T> {
    if (error) {
        // 這裡呼叫我們剛修好的 handleSupabaseError
        return {
            success: false,
            data: null as T, // 當錯誤發生時，data 視為 null
            error: handleSupabaseError(error),
        };
    }

    return {
        success: true,
        data: data as T,
        error: error as ApiError || undefined,
    };
}

// 匯出 supabase 實例供其他 service 使用
export { supabase }
