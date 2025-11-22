# 軍用點名系統 - React + TypeScript 專案架構

## 📁 專案樹狀圖

```
military-roll-call-system/
├── public/
│   └── favicon.ico
│
├── src/
│   ├── main.tsx                          # 應用程式入口
│   ├── App.tsx                           # 根組件（路由配置）
│   ├── index.css                         # 全域樣式（Tailwind）
│   │
│   ├── assets/                           # 靜態資源
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── config/                           # 配置檔案
│   │   ├── supabase.ts                   # Supabase 客戶端配置
│   │   ├── constants.ts                  # 常數定義
│   │   └── routes.ts                     # 路由路徑常數
│   │
│   ├── types/                            # TypeScript 型別定義
│   │   ├── index.ts                      # 統一匯出
│   │   ├── auth.types.ts                 # 認證相關型別
│   │   ├── user.types.ts                 # 使用者相關型別
│   │   ├── rollCall.types.ts             # 點名相關型別
│   │   ├── activity.types.ts             # 活動/請假相關型別
│   │   └── common.types.ts               # 通用型別
│   │
│   ├── stores/                           # Zustand 狀態管理
│   │   ├── index.ts                      # 統一匯出
│   │   ├── authStore.ts                  # 認證狀態（登入、登出、JWT）
│   │   ├── userStore.ts                  # 使用者資訊狀態
│   │   ├── rollCallStore.ts              # 點名狀態
│   │   ├── activityStore.ts              # 活動/請假狀態
│   │   └── notificationStore.ts          # 通知/提示訊息狀態
│   │
│   ├── services/                         # API 服務層
│   │   ├── index.ts                      # 統一匯出
│   │   ├── api.ts                        # API 基礎配置（Axios/Fetch）
│   │   ├── auth.service.ts               # 認證服務（登入、登出、註冊）
│   │   ├── user.service.ts               # 使用者服務
│   │   ├── rollCall.service.ts           # 點名服務
│   │   ├── activity.service.ts           # 活動/請假服務
│   │   ├── invitation.service.ts         # 邀請服務（管理員用）
│   │   └── admin.service.ts              # 管理員專用服務
│   │
│   ├── hooks/                            # 自訂 React Hooks
│   │   ├── index.ts                      # 統一匯出
│   │   ├── useAuth.ts                    # 認證相關 Hook
│   │   ├── usePermission.ts              # 權限檢查 Hook
│   │   ├── useRollCall.ts                # 點名相關 Hook
│   │   ├── useActivity.ts                # 活動相關 Hook
│   │   └── useToast.ts                   # Toast 通知 Hook
│   │
│   ├── utils/                            # 工具函數
│   │   ├── index.ts                      # 統一匯出
│   │   ├── jwt.ts                        # JWT 處理工具
│   │   ├── date.ts                       # 日期格式化工具
│   │   ├── validator.ts                  # 表單驗證工具
│   │   ├── permission.ts                 # 權限檢查工具
│   │   └── storage.ts                    # LocalStorage 封裝
│   │
│   ├── components/                       # 可重用組件
│   │   ├── common/                       # 通用組件
│   │   │   ├── index.ts
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   │
│   │   ├── layout/                       # 佈局組件
│   │   │   ├── index.ts
│   │   │   ├── Header.tsx                # 頂部導航欄
│   │   │   ├── Sidebar.tsx               # 側邊欄
│   │   │   ├── Footer.tsx                # 底部
│   │   │   ├── MainLayout.tsx            # 主要佈局（含 Header + Sidebar）
│   │   │   └── AuthLayout.tsx            # 認證頁面佈局（登入/註冊）
│   │   │
│   │   ├── auth/                         # 認證相關組件
│   │   │   ├── index.ts
│   │   │   ├── LoginForm.tsx             # 登入表單
│   │   │   ├── RegisterForm.tsx          # 註冊表單
│   │   │   └── ProtectedRoute.tsx        # 路由保護組件
│   │   │
│   │   ├── rollCall/                     # 點名相關組件
│   │   │   ├── index.ts
│   │   │   ├── RollCallForm.tsx          # 點名表單
│   │   │   ├── RollCallHistory.tsx       # 點名歷史記錄
│   │   │   ├── RollCallStats.tsx         # 點名統計卡片
│   │   │   └── RollCallSchedule.tsx      # 點名時間表
│   │   │
│   │   ├── activity/                     # 活動/請假相關組件
│   │   │   ├── index.ts
│   │   │   ├── ActivityForm.tsx          # 請假/活動申請表單
│   │   │   ├── ActivityList.tsx          # 活動列表
│   │   │   ├── ActivityCard.tsx          # 活動卡片
│   │   │   ├── ApprovalPanel.tsx         # 審核面板（管理員用）
│   │   │   └── ActivityCalendar.tsx      # 活動日曆視圖
│   │   │
│   │   └── admin/                        # 管理員專用組件
│   │       ├── index.ts
│   │       ├── UserManagement.tsx        # 使用者管理表格
│   │       ├── InvitationPanel.tsx       # 邀請使用者面板
│   │       ├── PermissionEditor.tsx      # 權限編輯器
│   │       ├── GroupStructure.tsx        # 組織架構樹狀圖
│   │       ├── StatsDashboard.tsx        # 統計儀表板
│   │       └── AuditLogViewer.tsx        # 審計日誌查看器
│   │
│   ├── pages/                            # 頁面組件
│   │   ├── index.ts                      # 統一匯出
│   │   │
│   │   ├── auth/                         # 認證頁面
│   │   │   ├── LoginPage.tsx             # 登入頁面
│   │   │   ├── RegisterPage.tsx          # 註冊頁面（邀請連結用）
│   │   │   └── ForgotPasswordPage.tsx    # 忘記密碼頁面
│   │   │
│   │   ├── soldier/                      # 一般官兵頁面
│   │   │   ├── DashboardPage.tsx         # 個人儀表板
│   │   │   ├── RollCallPage.tsx          # 點名回報頁面
│   │   │   ├── ActivityPage.tsx          # 請假申請頁面
│   │   │   ├── ProfilePage.tsx           # 個人資料頁面
│   │   │   └── HistoryPage.tsx           # 歷史記錄頁面
│   │   │
│   │   ├── leader/                       # 管理階層頁面（排長、連長等）
│   │   │   ├── DashboardPage.tsx         # 管理儀表板
│   │   │   ├── TeamRollCallPage.tsx      # 團隊點名管理
│   │   │   ├── ApprovalPage.tsx          # 請假審核頁面
│   │   │   ├── ReportsPage.tsx           # 報表頁面
│   │   │   └── TeamManagementPage.tsx    # 團隊管理頁面
│   │   │
│   │   ├── admin/                        # 系統管理員頁面
│   │   │   ├── DashboardPage.tsx         # 管理員儀表板
│   │   │   ├── UserManagementPage.tsx    # 使用者管理頁面
│   │   │   ├── InvitationPage.tsx        # 邀請管理頁面
│   │   │   ├── SystemSettingsPage.tsx    # 系統設定頁面
│   │   │   ├── AuditLogPage.tsx          # 審計日誌頁面
│   │   │   └── OrganizationPage.tsx      # 組織架構管理頁面
│   │   │
│   │   ├── NotFoundPage.tsx              # 404 頁面
│   │   └── UnauthorizedPage.tsx          # 403 權限不足頁面
│   │
│   └── routes/                           # 路由配置
│       ├── index.tsx                     # 主路由配置
│       ├── AuthRoutes.tsx                # 認證相關路由
│       ├── SoldierRoutes.tsx             # 一般官兵路由
│       ├── LeaderRoutes.tsx              # 管理階層路由
│       └── AdminRoutes.tsx               # 管理員路由
│
├── .env                                  # 環境變數
├── .env.example                          # 環境變數範例
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 📋 主要功能模組

### 1. 認證模組 (Auth)
- ✅ JWT Token 管理
- ✅ 登入/登出
- ✅ 註冊（透過邀請連結）
- ✅ 路由保護
- ✅ 權限檢查

### 2. 一般官兵模組 (Soldier)
- ✅ 個人儀表板（顯示今日點名狀態、待辦事項）
- ✅ 點名回報（早點名、午點名、晚點名）
- ✅ 請假申請（事假、病假、特休等）
- ✅ 歷史記錄查詢
- ✅ 個人資料管理

### 3. 管理階層模組 (Leader)
- ✅ 團隊儀表板（團隊點名統計）
- ✅ 團隊點名管理（查看/編輯團隊成員點名）
- ✅ 請假審核（審核/駁回請假申請）
- ✅ 報表生成（點名率、出缺勤統計）
- ✅ 團隊成員管理

### 4. 系統管理員模組 (Admin)
- ✅ 系統儀表板（全系統統計）
- ✅ 使用者管理（啟用/停用帳號、變更權限）
- ✅ 邀請使用者（發送註冊連結）
- ✅ 組織架構管理（編輯排組結構）
- ✅ 系統設定
- ✅ 審計日誌查看

## 🎨 UI 組件（使用 DaisyUI）

### DaisyUI 主要組件使用規劃
- **Button**: `btn`, `btn-primary`, `btn-secondary`, `btn-ghost`
- **Card**: `card`, `card-body`, `card-title`
- **Table**: `table`, `table-zebra`, `table-compact`
- **Modal**: `modal`, `modal-box`
- **Badge**: `badge`, `badge-success`, `badge-warning`
- **Alert**: `alert`, `alert-success`, `alert-error`
- **Form**: `form-control`, `input`, `select`, `textarea`
- **Navbar**: `navbar`, `navbar-start`, `navbar-end`
- **Drawer**: `drawer`, `drawer-side` (側邊欄)
- **Stats**: `stats`, `stat` (統計卡片)
- **Timeline**: `timeline` (歷史記錄)

## 🔐 權限層級路由規劃

```typescript
// 路由權限對應
const ROUTE_PERMISSIONS = {
  '/soldier/*': ['一般回報人員', '值星', '排長', '連長', '營長', '系統管理員'],
  '/leader/*': ['值星', '排長', '連長', '營長', '系統管理員'],
  '/admin/*': ['系統管理員']
}
```

## 📊 Zustand Store 結構

### authStore
- user: 當前使用者資訊
- token: JWT Token
- isAuthenticated: 是否已登入
- permissions: 權限列表
- login()
- logout()
- refreshToken()

### userStore
- profile: 個人資料
- updateProfile()
- fetchProfile()

### rollCallStore
- todayRollCalls: 今日點名列表
- rollCallHistory: 歷史記錄
- submitRollCall()
- fetchRollCalls()

### activityStore
- myActivities: 我的活動/請假
- pendingApprovals: 待審核列表（管理者用）
- createActivity()
- updateActivity()
- approveActivity()

## 🚀 路由結構

```
/                           → 根據權限重定向
/login                      → 登入頁面
/register?token=xxx         → 註冊頁面（需邀請 token）

# 一般官兵
/soldier/dashboard          → 個人儀表板
/soldier/roll-call          → 點名回報
/soldier/activity           → 請假申請
/soldier/history            → 歷史記錄
/soldier/profile            → 個人資料

# 管理階層
/leader/dashboard           → 管理儀表板
/leader/team-roll-call      → 團隊點名管理
/leader/approval            → 請假審核
/leader/reports             → 報表
/leader/team                → 團隊管理

# 系統管理員
/admin/dashboard            → 管理員儀表板
/admin/users                → 使用者管理
/admin/invitations          → 邀請管理
/admin/organization         → 組織架構
/admin/settings             → 系統設定
/admin/audit-log            → 審計日誌

# 錯誤頁面
/404                        → 頁面不存在
/403                        → 權限不足
```

---

