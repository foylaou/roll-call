-- =============================================
-- 軍用點名系統資料庫初始化
-- =============================================

-- 啟用必要的擴展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================
-- 1. 基礎參考資料表
-- =============================================

-- 位階類型表
CREATE TABLE rank_type (
                           id SERIAL PRIMARY KEY,
                           name VARCHAR(50) NOT NULL UNIQUE,
                           description TEXT,
                           sort_order INTEGER NOT NULL DEFAULT 0,
                           created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                           updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE rank_type IS '位階類型（士兵、士官、軍官）';

-- 位階管理表
CREATE TABLE rank (
                      id SERIAL PRIMARY KEY,
                      name VARCHAR(50) NOT NULL,
                      type_id INTEGER NOT NULL REFERENCES rank_type(id) ON DELETE RESTRICT,
                      abbreviation VARCHAR(10) NOT NULL,
                      sort_order INTEGER NOT NULL DEFAULT 0,
                      pay_grade VARCHAR(10),
                      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                      UNIQUE(name, type_id)
);

COMMENT ON TABLE rank IS '位階管理（二兵、一兵、上兵等）';

-- 官科表
CREATE TABLE branch_of_service (
                                   id SERIAL PRIMARY KEY,
                                   name VARCHAR(50) NOT NULL UNIQUE,
                                   code VARCHAR(10) NOT NULL UNIQUE,
                                   description TEXT,
                                   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                   updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE branch_of_service IS '官科（醫務、步兵、砲兵等）';

-- 權限角色表
CREATE TABLE permission_role (
                                 id SERIAL PRIMARY KEY,
                                 name VARCHAR(50) NOT NULL UNIQUE,
                                 description TEXT,
                                 permissions TEXT[] NOT NULL DEFAULT '{}',
                                 created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                 updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE permission_role IS '權限角色（一般士兵、班長、排長等）';

-- 點名狀態類型表
CREATE TABLE roll_call_status_type (
                                       id SERIAL PRIMARY KEY,
                                       name VARCHAR(50) NOT NULL UNIQUE,
                                       description TEXT,
                                       color_code VARCHAR(7) NOT NULL DEFAULT '#000000',
                                       requires_approval BOOLEAN NOT NULL DEFAULT FALSE,
                                       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                       updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE roll_call_status_type IS '點名狀態類型（出席、請假、公差等）';

-- 活動類型表
CREATE TABLE activity_type (
                               id SERIAL PRIMARY KEY,
                               name VARCHAR(50) NOT NULL UNIQUE,
                               description TEXT,
                               requires_approval BOOLEAN NOT NULL DEFAULT TRUE,
                               max_duration_days INTEGER,
                               color_code VARCHAR(7) NOT NULL DEFAULT '#000000',
                               created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                               updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE activity_type IS '活動類型（洽公、全休、半休等）';

-- =============================================
-- 2. 組織架構
-- =============================================

-- 排組表
CREATE TABLE "group" (
                         id SERIAL PRIMARY KEY,
                         name VARCHAR(100) NOT NULL,
                         parent_id INTEGER REFERENCES "group"(id) ON DELETE SET NULL,
                         level INTEGER NOT NULL DEFAULT 0,
                         leader_id INTEGER, -- 外鍵將在建立 people 表後新增
                         description TEXT,
                         created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                         updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                         CONSTRAINT check_level_non_negative CHECK (level >= 0)
);

COMMENT ON TABLE "group" IS '排組組織架構（支援階層結構）';

CREATE INDEX idx_group_parent_id ON "group"(parent_id);
CREATE INDEX idx_group_level ON "group"(level);

-- =============================================
-- 3. 人員管理
-- =============================================

-- 人員表
CREATE TABLE people (
                        id SERIAL PRIMARY KEY,
                        group_id INTEGER REFERENCES "group"(id) ON DELETE SET NULL,
                        name VARCHAR(100) NOT NULL,
                        sex VARCHAR(10) CHECK (sex IN ('男', '女', '其他')),
                        mobile VARCHAR(20),
                        line_id VARCHAR(100),
                        rank_id INTEGER REFERENCES rank(id) ON DELETE SET NULL,
                        branch_of_service_id INTEGER REFERENCES branch_of_service(id) ON DELETE SET NULL,
                        role_id INTEGER REFERENCES permission_role(id) ON DELETE SET NULL,
                        nickname VARCHAR(50),
                        hash_password TEXT NOT NULL,
                        email VARCHAR(255) UNIQUE,
                        birth_date DATE,
                        enlistment_date DATE,
                        discharge_date DATE,
                        blood_type VARCHAR(5) CHECK (blood_type IN ('A', 'B', 'AB', 'O', 'A+', 'B+', 'AB+', 'O+', 'A-', 'B-', 'AB-', 'O-')),
                        emergency_contact VARCHAR(100),
                        emergency_phone VARCHAR(20),
                        status VARCHAR(20) NOT NULL DEFAULT '服役中' CHECK (status IN ('服役中', '退伍', '停役', '其他')),
                        remarks TEXT,
                        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                        CONSTRAINT check_discharge_after_enlistment CHECK (discharge_date IS NULL OR discharge_date >= enlistment_date)
);

COMMENT ON TABLE people IS '人員資料表';

CREATE INDEX idx_people_group_id ON people(group_id);
CREATE INDEX idx_people_rank_id ON people(rank_id);
CREATE INDEX idx_people_branch_id ON people(branch_of_service_id);
CREATE INDEX idx_people_status ON people(status);
CREATE INDEX idx_people_email ON people(email);

-- 新增 group 表的 leader_id 外鍵約束
ALTER TABLE "group" ADD CONSTRAINT fk_group_leader
    FOREIGN KEY (leader_id) REFERENCES people(id) ON DELETE SET NULL;

CREATE INDEX idx_group_leader_id ON "group"(leader_id);

-- =============================================
-- 4. 點名系統
-- =============================================

-- 點名時間管理表
CREATE TABLE roll_call_time (
                                id SERIAL PRIMARY KEY,
                                name VARCHAR(50) NOT NULL,
                                time_from TIME NOT NULL,
                                time_to TIME NOT NULL,
                                weekday VARCHAR(20) NOT NULL, -- 格式: '1,2,3,4,5' 代表週一到週五
                                is_active BOOLEAN NOT NULL DEFAULT TRUE,
                                description TEXT,
                                sort_order INTEGER NOT NULL DEFAULT 0,
                                created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                CONSTRAINT check_time_order CHECK (time_to > time_from)
);

COMMENT ON TABLE roll_call_time IS '點名時間管理（早點名、午點名、晚點名）';
COMMENT ON COLUMN roll_call_time.weekday IS '星期幾生效，格式: 1,2,3,4,5,6,7';

CREATE INDEX idx_roll_call_time_active ON roll_call_time(is_active);

-- 點名紀錄表
CREATE TABLE roll_call_record (
                                  id SERIAL PRIMARY KEY,
                                  roll_call_time_id INTEGER NOT NULL REFERENCES roll_call_time(id) ON DELETE RESTRICT,
                                  people_id INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
                                  date DATE NOT NULL,
                                  status VARCHAR(20) NOT NULL DEFAULT '出席',
                                  reason TEXT,
                                  approver_id INTEGER REFERENCES people(id) ON DELETE SET NULL,
                                  remarks TEXT,
                                  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                  UNIQUE(roll_call_time_id, people_id, date)
);

COMMENT ON TABLE roll_call_record IS '點名紀錄';

CREATE INDEX idx_roll_call_record_date ON roll_call_record(date);
CREATE INDEX idx_roll_call_record_people_id ON roll_call_record(people_id);
CREATE INDEX idx_roll_call_record_time_id ON roll_call_record(roll_call_time_id);
CREATE INDEX idx_roll_call_record_status ON roll_call_record(status);
CREATE INDEX idx_roll_call_record_people_date ON roll_call_record(people_id, date);

-- =============================================
-- 5. 活動管理
-- =============================================

-- 活動管理表
CREATE TABLE activity_management (
                                     id SERIAL PRIMARY KEY,
                                     people_id INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
                                     activity_type_id INTEGER NOT NULL REFERENCES activity_type(id) ON DELETE RESTRICT,
                                     date_from DATE NOT NULL,
                                     date_to DATE NOT NULL,
                                     time_from TIME,
                                     time_to TIME,
                                     reason TEXT,
                                     destination VARCHAR(255),
                                     approver_id INTEGER REFERENCES people(id) ON DELETE SET NULL,
                                     status VARCHAR(20) NOT NULL DEFAULT '待審核' CHECK (status IN ('待審核', '已核准', '已駁回', '已取消')),
                                     remarks TEXT,
                                     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                                     CONSTRAINT check_date_order CHECK (date_to >= date_from),
                                     CONSTRAINT check_time_order_activity CHECK (time_to IS NULL OR time_from IS NULL OR time_to > time_from)
);

COMMENT ON TABLE activity_management IS '活動管理（請假、公差、休假等）';

CREATE INDEX idx_activity_people_id ON activity_management(people_id);
CREATE INDEX idx_activity_type_id ON activity_management(activity_type_id);
CREATE INDEX idx_activity_status ON activity_management(status);
CREATE INDEX idx_activity_date_range ON activity_management(date_from, date_to);
CREATE INDEX idx_activity_approver_id ON activity_management(approver_id);

-- 核准紀錄表
CREATE TABLE approval_record (
                                 id SERIAL PRIMARY KEY,
                                 activity_id INTEGER NOT NULL REFERENCES activity_management(id) ON DELETE CASCADE,
                                 approver_id INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
                                 approval_date DATE NOT NULL,
                                 status VARCHAR(20) NOT NULL CHECK (status IN ('核准', '駁回', '待審')),
                                 comments TEXT,
                                 created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE approval_record IS '核准紀錄（活動審核歷程）';

CREATE INDEX idx_approval_activity_id ON approval_record(activity_id);
CREATE INDEX idx_approval_approver_id ON approval_record(approver_id);
CREATE INDEX idx_approval_date ON approval_record(approval_date);

-- =============================================
-- 6. 更新時間戳記觸發器
-- =============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 為所有有 updated_at 欄位的表建立觸發器
CREATE TRIGGER update_rank_type_updated_at BEFORE UPDATE ON rank_type
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rank_updated_at BEFORE UPDATE ON rank
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_branch_of_service_updated_at BEFORE UPDATE ON branch_of_service
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_permission_role_updated_at BEFORE UPDATE ON permission_role
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_roll_call_status_type_updated_at BEFORE UPDATE ON roll_call_status_type
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_activity_type_updated_at BEFORE UPDATE ON activity_type
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_group_updated_at BEFORE UPDATE ON "group"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_people_updated_at BEFORE UPDATE ON people
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_roll_call_time_updated_at BEFORE UPDATE ON roll_call_time
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_roll_call_record_updated_at BEFORE UPDATE ON roll_call_record
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_activity_management_updated_at BEFORE UPDATE ON activity_management
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- 7. Row Level Security (RLS) 政策
-- =============================================

-- 啟用 RLS
ALTER TABLE people ENABLE ROW LEVEL SECURITY;
ALTER TABLE roll_call_record ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_management ENABLE ROW LEVEL SECURITY;
ALTER TABLE approval_record ENABLE ROW LEVEL SECURITY;

-- People 表的 RLS 政策
-- 所有人都可以查看基本資料
CREATE POLICY "People are viewable by everyone" ON people
    FOR SELECT USING (true);

-- 只能更新自己的資料
CREATE POLICY "Users can update their own data" ON people
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Roll Call Record 的 RLS 政策
-- 可以查看自己的點名紀錄
CREATE POLICY "Users can view their own roll call records" ON roll_call_record
    FOR SELECT USING (auth.uid()::text = people_id::text);

-- 可以新增自己的點名紀錄
CREATE POLICY "Users can insert their own roll call records" ON roll_call_record
    FOR INSERT WITH CHECK (auth.uid()::text = people_id::text);

-- Activity Management 的 RLS 政策
-- 可以查看自己的活動
CREATE POLICY "Users can view their own activities" ON activity_management
    FOR SELECT USING (auth.uid()::text = people_id::text);

-- 可以新增自己的活動
CREATE POLICY "Users can insert their own activities" ON activity_management
    FOR INSERT WITH CHECK (auth.uid()::text = people_id::text);

-- 可以更新自己的活動（僅在待審核狀態）
CREATE POLICY "Users can update their own pending activities" ON activity_management
    FOR UPDATE USING (auth.uid()::text = people_id::text AND status = '待審核');

-- Approval Record 的 RLS 政策
-- 可以查看與自己相關的核准紀錄
CREATE POLICY "Users can view related approval records" ON approval_record
    FOR SELECT USING (
                   EXISTS (
                   SELECT 1 FROM activity_management
                   WHERE activity_management.id = approval_record.activity_id
                   AND activity_management.people_id::text = auth.uid()::text
                   )
                   );

-- =============================================
-- 8. 建立視圖
-- =============================================

-- 人員完整資訊視圖
CREATE OR REPLACE VIEW v_people_full_info AS
SELECT
    p.id,
    p.name,
    p.nickname,
    p.sex,
    p.mobile,
    p.email,
    p.status,
    g.name as group_name,
    g.level as group_level,
    r.name as rank_name,
    r.abbreviation as rank_abbr,
    rt.name as rank_type_name,
    b.name as branch_name,
    b.code as branch_code,
    pr.name as role_name,
    p.enlistment_date,
    p.discharge_date,
    p.created_at,
    p.updated_at
FROM people p
         LEFT JOIN "group" g ON p.group_id = g.id
         LEFT JOIN rank r ON p.rank_id = r.id
         LEFT JOIN rank_type rt ON r.type_id = rt.id
         LEFT JOIN branch_of_service b ON p.branch_of_service_id = b.id
         LEFT JOIN permission_role pr ON p.role_id = pr.id;

-- 點名統計視圖
CREATE OR REPLACE VIEW v_roll_call_statistics AS
SELECT
    rct.name as roll_call_time_name,
    rcr.date,
    rcr.status,
    COUNT(*) as count,
    ARRAY_AGG(p.name) as people_names
FROM roll_call_record rcr
    JOIN roll_call_time rct ON rcr.roll_call_time_id = rct.id
    JOIN people p ON rcr.people_id = p.id
GROUP BY rct.name, rcr.date, rcr.status
ORDER BY rcr.date DESC, rct.name;

-- 活動審核待辦視圖
CREATE OR REPLACE VIEW v_pending_activities AS
SELECT
    am.id,
    p.name as applicant_name,
    p.group_id,
    g.name as group_name,
    at.name as activity_type_name,
    am.date_from,
    am.date_to,
    am.reason,
    am.status,
    am.created_at
FROM activity_management am
         JOIN people p ON am.people_id = p.id
         JOIN "group" g ON p.group_id = g.id
         JOIN activity_type at ON am.activity_type_id = at.id
WHERE am.status = '待審核'
ORDER BY am.created_at;

COMMENT ON VIEW v_people_full_info IS '人員完整資訊視圖';
COMMENT ON VIEW v_roll_call_statistics IS '點名統計視圖';
COMMENT ON VIEW v_pending_activities IS '待審核活動視圖';
