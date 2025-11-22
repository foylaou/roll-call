// src/utils/storage.ts

/**
 * LocalStorage 封裝工具
 */
export const storage = {
    /**
     * 取得資料
     */
    get: <T>(key: string): T | null => {
        try {
            const item = localStorage.getItem(key)
            if (!item) return null
            return JSON.parse(item) as T
        } catch (error) {
            console.error(`Error getting item ${key} from localStorage:`, error)
            return null
        }
    },

    /**
     * 設定資料
     */
    set: <T>(key: string, value: T): void => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch (error) {
            console.error(`Error setting item ${key} to localStorage:`, error)
        }
    },

    /**
     * 移除資料
     */
    remove: (key: string): void => {
        try {
            localStorage.removeItem(key)
        } catch (error) {
            console.error(`Error removing item ${key} from localStorage:`, error)
        }
    },

    /**
     * 清除所有資料
     */
    clear: (): void => {
        try {
            localStorage.clear()
        } catch (error) {
            console.error('Error clearing localStorage:', error)
        }
    },

    /**
     * 檢查 key 是否存在
     */
    has: (key: string): boolean => {
        return localStorage.getItem(key) !== null
    },

    /**
     * 取得所有 keys
     */
    keys: (): string[] => {
        return Object.keys(localStorage)
    },
}

/**
 * SessionStorage 封裝工具
 */
export const sessionStorage = {
    get: <T>(key: string): T | null => {
        try {
            const item = window.sessionStorage.getItem(key)
            if (!item) return null
            return JSON.parse(item) as T
        } catch (error) {
            console.error(`Error getting item ${key} from sessionStorage:`, error)
            return null
        }
    },

    set: <T>(key: string, value: T): void => {
        try {
            window.sessionStorage.setItem(key, JSON.stringify(value))
        } catch (error) {
            console.error(`Error setting item ${key} to sessionStorage:`, error)
        }
    },

    remove: (key: string): void => {
        try {
            window.sessionStorage.removeItem(key)
        } catch (error) {
            console.error(`Error removing item ${key} from sessionStorage:`, error)
        }
    },

    clear: (): void => {
        try {
            window.sessionStorage.clear()
        } catch (error) {
            console.error('Error clearing sessionStorage:', error)
        }
    },

    has: (key: string): boolean => {
        return window.sessionStorage.getItem(key) !== null
    },
}
