-- =============================================
-- 使用者註冊與邀請系統擴充
-- =============================================

-- =============================================
-- 1. 擴充 people 表，新增 Supabase Auth 關聯
-- =============================================

-- 新增 auth_user_id 欄位，連結到 Supabase Auth
ALTER TABLE people
    ADD COLUMN auth_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
ADD COLUMN is_active BOOLEAN NOT NULL DEFAULT TRUE,
ADD COLUMN last_login_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN created_by INTEGER REFERENCES people(id) ON DELETE SET NULL;

-- 建立唯一索引
CREATE UNIQUE INDEX idx_people_auth_user_id ON people(auth_user_id) WHERE auth_user_id IS NOT NULL;
CREATE INDEX idx_people_is_active ON people(is_active);
CREATE INDEX idx_people_created_by ON people(created_by);

COMMENT ON COLUMN people.auth_user_id IS 'Supabase Auth 使用者 ID';
COMMENT ON COLUMN people.is_active IS '帳號是否啟用';
COMMENT ON COLUMN people.last_login_at IS '最後登入時間';
COMMENT ON COLUMN people.created_by IS '由哪位管理員建立';

-- =============================================
-- 2. 更新權限角色資料
-- =============================================

-- 清空並重新定義權限角色
TRUNCATE TABLE permission_role CASCADE;

INSERT INTO permission_role (id, name, description, permissions) VALUES
                                                                     (1, '一般回報人員', '一般官兵，只能查看和回報自己的資料', ARRAY[
                                                                         'view_own_profile',
                                                                      'edit_own_profile',
                                                                      'view_own_roll_call',
                                                                      'submit_own_roll_call',
                                                                      'view_own_activity',
                                                                      'request_activity',
                                                                      'view_roll_call_schedule'
                                                                          ]),
                                                                     (2, '值星', '值星官，負責點名管理', ARRAY[
                                                                         'view_own_profile',
                                                                      'edit_own_profile',
                                                                      'view_own_roll_call',
                                                                      'submit_own_roll_call',
                                                                      'view_own_activity',
                                                                      'request_activity',
                                                                      'view_roll_call_schedule',
                                                                      'view_squad_roll_call',
                                                                      'manage_squad_roll_call',
                                                                      'view_squad_members',
                                                                      'approve_squad_activity'
                                                                          ]),
                                                                     (3, '排長', '排級管理階層', ARRAY[
                                                                         'view_own_profile',
                                                                      'edit_own_profile',
                                                                      'view_own_roll_call',
                                                                      'submit_own_roll_call',
                                                                      'view_own_activity',
                                                                      'request_activity',
                                                                      'view_roll_call_schedule',
                                                                      'view_platoon_roll_call',
                                                                      'manage_platoon_roll_call',
                                                                      'view_platoon_members',
                                                                      'approve_platoon_activity',
                                                                      'view_platoon_reports'
                                                                          ]),
                                                                     (4, '連長', '連級管理階層', ARRAY[
                                                                         'view_own_profile',
                                                                      'edit_own_profile',
                                                                      'view_own_roll_call',
                                                                      'submit_own_roll_call',
                                                                      'view_own_activity',
                                                                      'request_activity',
                                                                      'view_roll_call_schedule',
                                                                      'view_company_roll_call',
                                                                      'manage_company_roll_call',
                                                                      'view_company_members',
                                                                      'approve_company_activity',
                                                                      'view_company_reports',
                                                                      'manage_company_structure'
                                                                          ]),
                                                                     (5, '營長', '營級管理階層', ARRAY[
                                                                         'view_own_profile',
                                                                      'edit_own_profile',
                                                                      'view_own_roll_call',
                                                                      'submit_own_roll_call',
                                                                      'view_own_activity',
                                                                      'request_activity',
                                                                      'view_roll_call_schedule',
                                                                      'view_battalion_roll_call',
                                                                      'manage_battalion_roll_call',
                                                                      'view_battalion_members',
                                                                      'approve_battalion_activity',
                                                                      'view_battalion_reports',
                                                                      'manage_battalion_structure'
                                                                          ]),
                                                                     (6, '系統管理員', '完整系統管理權限', ARRAY[
                                                                         'admin_full_access',
                                                                      'manage_users',
                                                                      'manage_permissions',
                                                                      'manage_system_settings',
                                                                      'view_all_data',
                                                                      'manage_all_data',
                                                                      'send_invitations',
                                                                      'deactivate_users',
                                                                      'view_audit_logs',
                                                                      'manage_groups',
                                                                      'manage_rank',
                                                                      'manage_branch'
                                                                          ])
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            description = EXCLUDED.description,
                            permissions = EXCLUDED.permissions;

-- 重設序列
SELECT setval('permission_role_id_seq', (SELECT MAX(id) FROM permission_role));

-- =============================================
-- 3. 建立使用者邀請表
-- =============================================

CREATE TABLE user_invitation (
                                 id SERIAL PRIMARY KEY,
                                 email VARCHAR(255) NOT NULL,
                                 token UUID NOT NULL DEFAULT gen_random_uuid(),

    -- 預設人員資料
                                 name VARCHAR(100) NOT NULL,
                                 group_id INTEGER REFERENCES "group"(id) ON DELETE SET NULL,
                                 rank_id INTEGER REFERENCES rank(id) ON DELETE SET NULL,
                                 branch_of_service_id INTEGER REFERENCES branch_of_service(id) ON DELETE SET NULL,
                                 role_id INTEGER NOT NULL REFERENCES permission_role(id) ON DELETE RESTRICT,

    -- 邀請狀態
                                 invited_by INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
                                 invited_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
                                 expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW() + INTERVAL '7 days',

    -- 註冊狀態
                                 status VARCHAR(20) NOT NULL DEFAULT '待註冊' CHECK (status IN ('待註冊', '已註冊', '已過期', '已取消')),
                                 registered_at TIMESTAMP WITH TIME ZONE,
                                 registered_user_id INTEGER REFERENCES people(id) ON DELETE SET NULL,

    -- 備註
                                 remarks TEXT,

                                 UNIQUE(email, status),
                                 CONSTRAINT check_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
    );

COMMENT ON TABLE user_invitation IS '使用者邀請表';
COMMENT ON COLUMN user_invitation.token IS '邀請驗證 token（用於註冊連結）';
COMMENT ON COLUMN user_invitation.expires_at IS '邀請連結過期時間';

CREATE INDEX idx_invitation_token ON user_invitation(token);
CREATE INDEX idx_invitation_email ON user_invitation(email);
CREATE INDEX idx_invitation_status ON user_invitation(status);
CREATE INDEX idx_invitation_invited_by ON user_invitation(invited_by);
CREATE INDEX idx_invitation_expires_at ON user_invitation(expires_at);

-- =============================================
-- 4. 建立審計日誌表（記錄重要操作）
-- =============================================

CREATE TABLE audit_log (
                           id BIGSERIAL PRIMARY KEY,
                           user_id INTEGER REFERENCES people(id) ON DELETE SET NULL,
                           action VARCHAR(100) NOT NULL,
                           table_name VARCHAR(100),
                           record_id INTEGER,
                           old_values JSONB,
                           new_values JSONB,
                           ip_address INET,
                           user_agent TEXT,
                           created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE audit_log IS '系統審計日誌';
COMMENT ON COLUMN audit_log.action IS '操作類型（CREATE, UPDATE, DELETE, LOGIN, LOGOUT 等）';

CREATE INDEX idx_audit_log_user_id ON audit_log(user_id);
CREATE INDEX idx_audit_log_action ON audit_log(action);
CREATE INDEX idx_audit_log_table_name ON audit_log(table_name);
CREATE INDEX idx_audit_log_created_at ON audit_log(created_at);

-- =============================================
-- 5. 建立系統設定表
-- =============================================

CREATE TABLE system_setting (
                                key VARCHAR(100) PRIMARY KEY,
                                value TEXT NOT NULL,
                                value_type VARCHAR(20) NOT NULL CHECK (value_type IN ('string', 'number', 'boolean', 'json')),
                                description TEXT,
                                is_public BOOLEAN NOT NULL DEFAULT FALSE,
                                updated_by INTEGER REFERENCES people(id) ON DELETE SET NULL,
                                updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE system_setting IS '系統設定表';
COMMENT ON COLUMN system_setting.is_public IS '是否為公開設定（前端可讀取）';

-- 插入預設系統設定
INSERT INTO system_setting (key, value, value_type, description, is_public) VALUES
                                                                                ('invitation_expiry_days', '7', 'number', '邀請連結有效天數', FALSE),
                                                                                ('require_email_verification', 'true', 'boolean', '是否需要電子郵件驗證', FALSE),
                                                                                ('default_role_id', '1', 'number', '預設權限角色 ID', FALSE),
                                                                                ('system_name', '軍用點名系統', 'string', '系統名稱', TRUE),
                                                                                ('max_login_attempts', '5', 'number', '最大登入嘗試次數', FALSE),
                                                                                ('session_timeout_hours', '24', 'number', '登入階段逾時（小時）', FALSE);

-- =============================================
-- 6. 建立 RLS 政策
-- =============================================

-- User Invitation RLS
ALTER TABLE user_invitation ENABLE ROW LEVEL SECURITY;

-- 系統管理員可以查看所有邀請
CREATE POLICY "Admins can view all invitations" ON user_invitation
    FOR SELECT USING (
                   EXISTS (
                   SELECT 1 FROM people
                   WHERE people.auth_user_id = auth.uid()
                   AND people.role_id = 6
                   AND people.is_active = TRUE
                   )
                   );

-- 系統管理員可以建立邀請
CREATE POLICY "Admins can create invitations" ON user_invitation
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM people
            WHERE people.auth_user_id = auth.uid()
            AND people.role_id = 6
            AND people.is_active = TRUE
        )
    );

-- 系統管理員可以更新邀請
CREATE POLICY "Admins can update invitations" ON user_invitation
    FOR UPDATE USING (
                          EXISTS (
                          SELECT 1 FROM people
                          WHERE people.auth_user_id = auth.uid()
                          AND people.role_id = 6
                          AND people.is_active = TRUE
                          )
                          );

-- Audit Log RLS
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- 只有系統管理員可以查看審計日誌
CREATE POLICY "Only admins can view audit logs" ON audit_log
    FOR SELECT USING (
                   EXISTS (
                   SELECT 1 FROM people
                   WHERE people.auth_user_id = auth.uid()
                   AND people.role_id = 6
                   AND people.is_active = TRUE
                   )
                   );

-- System Setting RLS
ALTER TABLE system_setting ENABLE ROW LEVEL SECURITY;

-- 所有人可以查看公開設定
CREATE POLICY "Everyone can view public settings" ON system_setting
    FOR SELECT USING (is_public = TRUE);

-- 系統管理員可以查看所有設定
CREATE POLICY "Admins can view all settings" ON system_setting
    FOR SELECT USING (
                   EXISTS (
                   SELECT 1 FROM people
                   WHERE people.auth_user_id = auth.uid()
                   AND people.role_id = 6
                   AND people.is_active = TRUE
                   )
                   );

-- 系統管理員可以更新設定
CREATE POLICY "Admins can update settings" ON system_setting
    FOR UPDATE USING (
                   EXISTS (
                   SELECT 1 FROM people
                   WHERE people.auth_user_id = auth.uid()
                   AND people.role_id = 6
                   AND people.is_active = TRUE
                   )
                   );

-- =============================================
-- 7. 建立觸發器 - 自動過期邀請
-- =============================================

CREATE OR REPLACE FUNCTION auto_expire_invitations()
RETURNS TRIGGER AS $$
BEGIN
    -- 自動將過期的邀請標記為已過期
UPDATE user_invitation
SET status = '已過期'
WHERE status = '待註冊'
  AND expires_at < NOW();

RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- 每次查詢前檢查是否有過期邀請
CREATE TRIGGER trigger_auto_expire_invitations
    BEFORE INSERT OR UPDATE ON user_invitation
                         FOR EACH STATEMENT
                         EXECUTE FUNCTION auto_expire_invitations();

-- =============================================
-- 8. 建立觸發器 - 記錄登入時間
-- =============================================

CREATE OR REPLACE FUNCTION update_last_login()
RETURNS TRIGGER AS $$
BEGIN
UPDATE people
SET last_login_at = NOW()
WHERE auth_user_id = NEW.id;

RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 註：這個觸發器需要在 auth.users 表上建立
-- 但由於 auth schema 是 Supabase 管理的，我們改用 Database Function 來處理

-- =============================================
-- 9. 建立實用函數
-- =============================================

-- 檢查使用者權限
CREATE OR REPLACE FUNCTION has_permission(
    user_id UUID,
    required_permission TEXT
)
RETURNS BOOLEAN AS $$
DECLARE
user_permissions TEXT[];
BEGIN
SELECT pr.permissions INTO user_permissions
FROM people p
         JOIN permission_role pr ON p.role_id = pr.id
WHERE p.auth_user_id = user_id
  AND p.is_active = TRUE;

RETURN required_permission = ANY(user_permissions) OR 'admin_full_access' = ANY(user_permissions);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION has_permission IS '檢查使用者是否擁有特定權限';

-- 取得使用者資訊
CREATE OR REPLACE FUNCTION get_current_user_info()
RETURNS TABLE (
    id INTEGER,
    name VARCHAR(100),
    email VARCHAR(255),
    role_name VARCHAR(50),
    permissions TEXT[],
    group_name VARCHAR(100)
) AS $$
BEGIN
RETURN QUERY
SELECT
    p.id,
    p.name,
    p.email,
    pr.name as role_name,
    pr.permissions,
    g.name as group_name
FROM people p
         LEFT JOIN permission_role pr ON p.role_id = pr.id
         LEFT JOIN "group" g ON p.group_id = g.id
WHERE p.auth_user_id = auth.uid()
  AND p.is_active = TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION get_current_user_info IS '取得當前登入使用者的完整資訊';

-- 建立邀請連結
CREATE OR REPLACE FUNCTION create_invitation_url(
    invitation_id INTEGER
)
RETURNS TEXT AS $$
DECLARE
invitation_token UUID;
    base_url TEXT;
BEGIN
    -- 取得 token
SELECT token INTO invitation_token
FROM user_invitation
WHERE id = invitation_id
  AND status = '待註冊';

IF invitation_token IS NULL THEN
        RAISE EXCEPTION 'Invalid invitation or already registered';
END IF;

    -- 取得基礎 URL（從系統設定）
SELECT value INTO base_url
FROM system_setting
WHERE key = 'base_url';

IF base_url IS NULL THEN
        base_url := 'https://your-app.com'; -- 預設值
END IF;

RETURN base_url || '/register?token=' || invitation_token::TEXT;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION create_invitation_url IS '產生邀請註冊連結';

-- =============================================
-- 10. 建立視圖
-- =============================================

-- 待處理邀請視圖
CREATE OR REPLACE VIEW v_pending_invitations AS
SELECT
    ui.id,
    ui.email,
    ui.name,
    ui.token,
    g.name as group_name,
    r.name as rank_name,
    b.name as branch_name,
    pr.name as role_name,
    p.name as invited_by_name,
    ui.invited_at,
    ui.expires_at,
    ui.status,
    CASE
        WHEN ui.expires_at < NOW() THEN TRUE
        ELSE FALSE
        END as is_expired
FROM user_invitation ui
         LEFT JOIN "group" g ON ui.group_id = g.id
         LEFT JOIN rank r ON ui.rank_id = r.id
         LEFT JOIN branch_of_service b ON ui.branch_of_service_id = b.id
         LEFT JOIN permission_role pr ON ui.role_id = pr.id
         LEFT JOIN people p ON ui.invited_by = p.id
WHERE ui.status = '待註冊'
ORDER BY ui.invited_at DESC;

COMMENT ON VIEW v_pending_invitations IS '待處理邀請視圖';

-- 使用者權限視圖
CREATE OR REPLACE VIEW v_user_permissions AS
SELECT
    p.id,
    p.auth_user_id,
    p.name,
    p.email,
    p.is_active,
    pr.name as role_name,
    pr.permissions,
    g.name as group_name,
    g.level as group_level,
    p.last_login_at,
    p.created_at
FROM people p
         LEFT JOIN permission_role pr ON p.role_id = pr.id
         LEFT JOIN "group" g ON p.group_id = g.id
WHERE p.auth_user_id IS NOT NULL;

COMMENT ON VIEW v_user_permissions IS '使用者權限視圖';

-- =============================================
-- 11. 更新 updated_at 觸發器
-- =============================================

CREATE TRIGGER update_system_setting_updated_at BEFORE UPDATE ON system_setting
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
