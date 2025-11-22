// src/config/constants.ts

// 權限角色 ID
export const ROLE_IDS = {
    SOLDIER: 1,        // 一般回報人員
    DUTY_OFFICER: 2,   // 值星
    PLATOON_LEADER: 3, // 排長
    COMPANY_LEADER: 4, // 連長
    BATTALION_LEADER: 5, // 營長
    ADMIN: 6,          // 系統管理員
} as const

// 權限角色名稱
export const ROLE_NAMES = {
    [ROLE_IDS.SOLDIER]: '一般回報人員',
    [ROLE_IDS.DUTY_OFFICER]: '值星',
    [ROLE_IDS.PLATOON_LEADER]: '排長',
    [ROLE_IDS.COMPANY_LEADER]: '連長',
    [ROLE_IDS.BATTALION_LEADER]: '營長',
    [ROLE_IDS.ADMIN]: '系統管理員',
} as const

// 點名狀態
export const ROLL_CALL_STATUS = {
    PRESENT: '出席',
    LEAVE: '請假',
    DUTY: '公差',
    OVERNIGHT: '外宿',
    TRAINING: '受訓',
    MEDICAL: '就醫',
    ABSENT: '缺席',
    LATE: '遲到',
} as const

// 點名狀態顏色（對應 DaisyUI）
export const ROLL_CALL_STATUS_COLORS = {
    出席: 'badge-success',
    請假: 'badge-warning',
    公差: 'badge-info',
    外宿: 'badge-secondary',
    受訓: 'badge-accent',
    就醫: 'badge-error',
    缺席: 'badge-neutral',
    遲到: 'badge-ghost',
} as const

// 活動狀態
export const ACTIVITY_STATUS = {
    PENDING: '待審核',
    APPROVED: '已核准',
    REJECTED: '已駁回',
    CANCELLED: '已取消',
} as const

// 活動狀態顏色
export const ACTIVITY_STATUS_COLORS = {
    待審核: 'badge-warning',
    已核准: 'badge-success',
    已駁回: 'badge-error',
    已取消: 'badge-ghost',
} as const

// 活動類型
export const ACTIVITY_TYPES = {
    OFFICIAL: '洽公',
    FULL_DAY_OFF: '全休',
    HALF_DAY_OFF: '半休',
    SPECIAL_LEAVE: '特休',
    SICK_LEAVE: '病假',
    PERSONAL_LEAVE: '事假',
    DUTY: '公差',
    TRAINING: '受訓',
} as const

// LocalStorage Keys
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth_token',
    USER_INFO: 'user_info',
    THEME: 'theme',
} as const

// 日期格式
export const DATE_FORMATS = {
    DISPLAY: 'YYYY-MM-DD',
    DATETIME: 'YYYY-MM-DD HH:mm',
    TIME: 'HH:mm',
    FULL: 'YYYY年MM月DD日 HH:mm:ss',
} as const

// 點名時間段
export const ROLL_CALL_TIMES = {
    MORNING: '早點名',
    NOON: '午點名',
    EVENING: '晚點名',
    HOLIDAY: '假日點名',
} as const

// 分頁設定
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 20,
    PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
} as const

// Toast 訊息持續時間（毫秒）
export const TOAST_DURATION = {
    SUCCESS: 3000,
    ERROR: 5000,
    INFO: 3000,
    WARNING: 4000,
} as const

// API 請求超時時間（毫秒）
export const API_TIMEOUT = 30000

// 檔案上傳限制
export const FILE_UPLOAD = {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
} as const
