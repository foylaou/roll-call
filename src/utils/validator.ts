// src/utils/validator.ts

/**
 * 驗證結果
 */
export interface ValidationResult {
    valid: boolean
    message?: string
}

/**
 * Email 驗證
 */
export const validateEmail = (email: string): ValidationResult => {
    if (!email) {
        return { valid: false, message: '請輸入 Email' }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        return { valid: false, message: 'Email 格式不正確' }
    }

    return { valid: true }
}

/**
 * 密碼驗證
 */
export const validatePassword = (password: string): ValidationResult => {
    if (!password) {
        return { valid: false, message: '請輸入密碼' }
    }

    if (password.length < 8) {
        return { valid: false, message: '密碼至少需要 8 個字元' }
    }

    if (password.length > 50) {
        return { valid: false, message: '密碼不可超過 50 個字元' }
    }

    // 可選：強密碼檢查（至少包含大小寫字母、數字）
    // const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
    // if (!strongPasswordRegex.test(password)) {
    //   return { valid: false, message: '密碼需包含大小寫字母及數字' }
    // }

    return { valid: true }
}

/**
 * 確認密碼驗證
 */
export const validateConfirmPassword = (
    password: string,
    confirmPassword: string
): ValidationResult => {
    if (!confirmPassword) {
        return { valid: false, message: '請確認密碼' }
    }

    if (password !== confirmPassword) {
        return { valid: false, message: '兩次密碼輸入不一致' }
    }

    return { valid: true }
}

/**
 * 手機號碼驗證（台灣格式）
 */
export const validatePhone = (phone: string): ValidationResult => {
    if (!phone) {
        return { valid: false, message: '請輸入手機號碼' }
    }

    // 台灣手機號碼格式：09開頭，共10碼
    const phoneRegex = /^09\d{8}$/
    if (!phoneRegex.test(phone)) {
        return { valid: false, message: '手機號碼格式不正確（例：0912345678）' }
    }

    return { valid: true }
}

/**
 * 必填欄位驗證
 */
export const validateRequired = (
    value: string | number | null | undefined,
    fieldName: string = '此欄位'
): ValidationResult => {
    if (value === null || value === undefined || value === '') {
        return { valid: false, message: `${fieldName}為必填` }
    }

    return { valid: true }
}

/**
 * 最小長度驗證
 */
export const validateMinLength = (
    value: string,
    minLength: number,
    fieldName: string = '此欄位'
): ValidationResult => {
    if (value.length < minLength) {
        return {
            valid: false,
            message: `${fieldName}至少需要 ${minLength} 個字元`,
        }
    }

    return { valid: true }
}

/**
 * 最大長度驗證
 */
export const validateMaxLength = (
    value: string,
    maxLength: number,
    fieldName: string = '此欄位'
): ValidationResult => {
    if (value.length > maxLength) {
        return {
            valid: false,
            message: `${fieldName}不可超過 ${maxLength} 個字元`,
        }
    }

    return { valid: true }
}

/**
 * 數字範圍驗證
 */
export const validateRange = (
    value: number,
    min: number,
    max: number,
    fieldName: string = '此欄位'
): ValidationResult => {
    if (value < min || value > max) {
        return {
            valid: false,
            message: `${fieldName}需介於 ${min} 到 ${max} 之間`,
        }
    }

    return { valid: true }
}

/**
 * 日期範圍驗證（結束日期需大於開始日期）
 */
export const validateDateRange = (
    startDate: string,
    endDate: string
): ValidationResult => {
    const start = new Date(startDate)
    const end = new Date(endDate)

    if (end < start) {
        return { valid: false, message: '結束日期需晚於開始日期' }
    }

    return { valid: true }
}

/**
 * 時間範圍驗證（結束時間需大於開始時間）
 */
export const validateTimeRange = (
    startTime: string,
    endTime: string
): ValidationResult => {
    if (endTime <= startTime) {
        return { valid: false, message: '結束時間需晚於開始時間' }
    }

    return { valid: true }
}

/**
 * 檔案大小驗證
 */
export const validateFileSize = (
    file: File,
    maxSizeMB: number
): ValidationResult => {
    const maxSizeBytes = maxSizeMB * 1024 * 1024

    if (file.size > maxSizeBytes) {
        return {
            valid: false,
            message: `檔案大小不可超過 ${maxSizeMB}MB`,
        }
    }

    return { valid: true }
}

/**
 * 檔案類型驗證
 */
export const validateFileType = (
    file: File,
    allowedTypes: string[]
): ValidationResult => {
    if (!allowedTypes.includes(file.type)) {
        return {
            valid: false,
            message: `不支援此檔案類型，允許的類型：${allowedTypes.join(', ')}`,
        }
    }

    return { valid: true }
}

/**
 * URL 驗證
 */
export const validateURL = (url: string): ValidationResult => {
    if (!url) {
        return { valid: false, message: '請輸入網址' }
    }

    try {
        new URL(url)
        return { valid: true }
    } catch {
        return { valid: false, message: '網址格式不正確' }
    }
}

/**
 * 身分證字號驗證（台灣）
 */
export const validateTaiwanID = (id: string): ValidationResult => {
    if (!id) {
        return { valid: false, message: '請輸入身分證字號' }
    }

    const idRegex = /^[A-Z][12]\d{8}$/
    if (!idRegex.test(id)) {
        return { valid: false, message: '身分證字號格式不正確' }
    }

    // 驗證檢查碼
    const weights = [1, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1]
    const letterValues: { [key: string]: number } = {
        A: 10, B: 11, C: 12, D: 13, E: 14, F: 15, G: 16, H: 17,
        I: 34, J: 18, K: 19, L: 20, M: 21, N: 22, O: 35, P: 23,
        Q: 24, R: 25, S: 26, T: 27, U: 28, V: 29, W: 32, X: 30,
        Y: 31, Z: 33,
    }

    const firstLetter = id.charAt(0)
    const letterValue = letterValues[firstLetter]
    const digits = [
        Math.floor(letterValue / 10),
        letterValue % 10,
        ...id.substring(1).split('').map(Number),
    ]

    const sum = digits.reduce((acc, digit, index) => acc + digit * weights[index], 0)

    if (sum % 10 !== 0) {
        return { valid: false, message: '身分證字號檢查碼錯誤' }
    }

    return { valid: true }
}

/**
 * 批次驗證
 */
export const validateAll = (
    validators: (() => ValidationResult)[]
): ValidationResult => {
    for (const validator of validators) {
        const result = validator()
        if (!result.valid) {
            return result
        }
    }

    return { valid: true }
}

/**
 * 表單驗證輔助函數
 */
export const createValidator = (
    rules: Record<string, (value: any) => ValidationResult>
) => {
    return (formData: Record<string, any>): Record<string, string> => {
        const errors: Record<string, string> = {}

        Object.keys(rules).forEach((field) => {
            const result = rules[field](formData[field])
            if (!result.valid && result.message) {
                errors[field] = result.message
            }
        })

        return errors
    }
}
