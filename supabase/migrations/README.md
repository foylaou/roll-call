# 軍用點名系統 Supabase Migrations

這是軍用點名系統的資料庫遷移檔案，使用 Supabase/PostgreSQL。



```bash
# 1. 先登入 Supabase
supabase login

# 2. 連結到遠端專案
supabase link --project-ref aemvbntjfiiognebwkot

# 3. 推送 migrations 到遠端
supabase db push

```
## 📁 檔案說明

### 1. `20251122054802_rollcall.sql`
主要的資料庫結構建立檔案，包含：

- **基礎參考資料表**
    - `rank_type` - 位階類型（士兵、士官、軍官）
    - `rank` - 位階管理（二兵、一兵、上兵等）
    - `branch_of_service` - 官科（醫務、步兵、砲兵等）
    - `permission_role` - 權限角色
    - `roll_call_status_type` - 點名狀態類型
    - `activity_type` - 活動類型

- **組織架構**
    - `group` - 排組（支援階層結構）

- **人員管理**
    - `people` - 人員資料表

- **點名系統**
    - `roll_call_time` - 點名時間管理
    - `roll_call_record` - 點名紀錄

- **活動管理**
    - `activity_management` - 活動管理（請假、公差等）
    - `approval_record` - 核准紀錄

- **其他功能**
    - 自動更新 `updated_at` 的觸發器
    - Row Level Security (RLS) 政策
    - 常用視圖（人員資訊、點名統計、待審核活動）

### 2. `20251122055147_init_data.sql`
初始資料種子檔案，包含：

- 位階類型與位階管理的完整資料
- 官科基礎資料
- 權限角色設定
- 點名狀態類型
- 活動類型
- 點名時間設定
- 組織架構範例

## 🚀 使用方式

### 方法一：使用 Supabase CLI

1. **安裝 Supabase CLI**
```bash
npm install -g supabase
```

2. **初始化 Supabase 專案**
```bash
supabase init
```

3. **將 migration 檔案放到正確位置**
```bash
# 將檔案複製到 supabase/migrations/ 目錄
cp 20251122000000_init_military_roll_call.sql supabase/migrations/
cp 20251122000001_seed_data.sql supabase/migrations/
```

4. **執行 migration**
```bash
# 本地開發
supabase db reset

# 或連接到遠端資料庫
supabase db push
```

### 方法二：直接在 Supabase Dashboard 執行

1. 登入 [Supabase Dashboard](https://app.supabase.com)
2. 選擇你的專案
3. 進入 SQL Editor
4. 依序執行：
    - 先執行 `20251122000000_init_military_roll_call.sql`
    - 再執行 `20251122000001_seed_data.sql`

### 方法三：使用 psql

```bash
# 連接到你的 Supabase 資料庫
psql "postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"

# 執行 migration
\i 20251122000000_init_military_roll_call.sql
\i 20251122000001_seed_data.sql
```

## 📊 資料表關聯圖

```
people (人員)
├── group (排組)
├── rank (位階)
│   └── rank_type (位階類型)
├── branch_of_service (官科)
├── permission_role (權限角色)
├── roll_call_record (點名紀錄)
│   ├── roll_call_time (點名時間)
│   └── roll_call_status_type (點名狀態類型)
└── activity_management (活動管理)
    ├── activity_type (活動類型)
    └── approval_record (核准紀錄)
```

## 🔐 Row Level Security (RLS)

系統已啟用以下 RLS 政策：

### People 表
- ✅ 所有人可查看基本資料
- ✅ 只能更新自己的資料

### Roll Call Record 表
- ✅ 可查看自己的點名紀錄
- ✅ 可新增自己的點名紀錄

### Activity Management 表
- ✅ 可查看自己的活動
- ✅ 可新增自己的活動
- ✅ 可更新自己待審核的活動

### Approval Record 表
- ✅ 可查看與自己相關的核准紀錄

## 📈 實用視圖

### v_people_full_info
人員完整資訊，包含排組、位階、官科等關聯資料

```sql
SELECT * FROM v_people_full_info;
```

### v_roll_call_statistics
點名統計，按日期和狀態分組

```sql
SELECT * FROM v_roll_call_statistics WHERE date >= '2025-11-01';
```

### v_pending_activities
待審核活動清單

```sql
SELECT * FROM v_pending_activities;
```

## 🔧 自訂索引

系統已建立以下索引以優化查詢效能：

- 人員表：group_id, rank_id, branch_id, status, email
- 點名紀錄：date, people_id, time_id, status
- 活動管理：people_id, type_id, status, date_range
- 組織架構：parent_id, level, leader_id

## ⚠️ 注意事項

1. **密碼儲存**：`people.hash_password` 欄位應儲存雜湊後的密碼，建議使用 bcrypt 或 Supabase Auth
2. **外鍵約束**：刪除參考資料時會受到約束保護
3. **序列重設**：seed data 執行後會自動重設序列
4. **RLS 政策**：請根據實際需求調整 RLS 政策

## 📝 後續開發建議

1. 整合 Supabase Auth 進行身份驗證
2. 建立更細緻的 RLS 政策（根據角色權限）
3. 新增審計日誌表記錄重要操作
4. 建立資料備份與還原機制
5. 新增更多統計與報表視圖

## 🤝 貢獻

如需修改資料庫結構，請：
1. 建立新的 migration 檔案（使用時間戳命名）
2. 更新此 README
3. 測試 migration 的向上與向下兼容性

## 📄 授權

此專案僅供學習與參考使用。
