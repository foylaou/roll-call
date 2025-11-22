-- =============================================
-- 完整初始化腳本（正確執行順序）
-- =============================================
-- 此腳本確保所有資料依照正確順序建立
-- 執行前請確認已執行主要的 migration 檔案
-- =============================================

BEGIN;

-- =============================================
-- 步驟 1: 基礎參考資料
-- =============================================

-- 位階類型
INSERT INTO rank_type (id, name, description, sort_order) VALUES
                                                              (0, '士兵', '義務役士兵', 0),
                                                              (1, '士官', '志願役士官', 1),
                                                              (2, '軍官', '志願役軍官', 2)
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            description = EXCLUDED.description,
                            sort_order = EXCLUDED.sort_order;

-- 位階管理
INSERT INTO rank (id, name, type_id, abbreviation, sort_order, pay_grade) VALUES
-- 士兵
(1, '二兵', 0, '二兵', 1, 'E-1'),
(2, '一兵', 0, '一兵', 2, 'E-2'),
(3, '上兵', 0, '上兵', 3, 'E-3'),
-- 士官
(4, '下士', 1, '下士', 4, 'E-4'),
(5, '中士', 1, '中士', 5, 'E-5'),
(6, '上士', 1, '上士', 6, 'E-6'),
(7, '士官長', 1, '士官長', 7, 'E-7'),
-- 軍官
(8, '少尉', 2, '少尉', 8, 'O-1'),
(9, '中尉', 2, '中尉', 9, 'O-2'),
(10, '上尉', 2, '上尉', 10, 'O-3'),
(11, '少校', 2, '少校', 11, 'O-4'),
(12, '中校', 2, '中校', 12, 'O-5'),
(13, '上校', 2, '上校', 13, 'O-6')
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            type_id = EXCLUDED.type_id,
                            abbreviation = EXCLUDED.abbreviation,
                            sort_order = EXCLUDED.sort_order,
                            pay_grade = EXCLUDED.pay_grade;

-- 官科
INSERT INTO branch_of_service (id, name, code, description) VALUES
                                                                (0, '醫務', 'MED', '醫療救護相關'),
                                                                (1, '步兵', 'INF', '陸軍步兵'),
                                                                (2, '砲兵', 'ART', '火砲兵科'),
                                                                (3, '裝甲', 'ARM', '裝甲兵科'),
                                                                (4, '工兵', 'ENG', '工程兵科'),
                                                                (5, '通信', 'SIG', '通信兵科'),
                                                                (6, '運輸', 'TRN', '運輸兵科'),
                                                                (7, '化學', 'CHM', '化學兵科')
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            code = EXCLUDED.code,
                            description = EXCLUDED.description;

-- 權限角色（包含新的權限設定）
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

-- 點名狀態類型
INSERT INTO roll_call_status_type (id, name, description, color_code, requires_approval) VALUES
                                                                                             (0, '出席', '正常出席點名', '#28a745', FALSE),
                                                                                             (1, '請假', '經核准請假', '#ffc107', TRUE),
                                                                                             (2, '公差', '執行公差勤務', '#17a2b8', TRUE),
                                                                                             (3, '外宿', '核准外宿', '#6f42c1', TRUE),
                                                                                             (4, '受訓', '參加訓練課程', '#fd7e14', TRUE),
                                                                                             (5, '就醫', '因病就醫', '#dc3545', TRUE),
                                                                                             (6, '缺席', '未經許可缺席', '#000000', FALSE),
                                                                                             (7, '遲到', '遲到', '#6c757d', FALSE)
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            description = EXCLUDED.description,
                            color_code = EXCLUDED.color_code,
                            requires_approval = EXCLUDED.requires_approval;

-- 活動類型
INSERT INTO activity_type (id, name, description, requires_approval, max_duration_days, color_code) VALUES
                                                                                                        (0, '洽公', '公務洽辦', TRUE, 1, '#17a2b8'),
                                                                                                        (1, '全休', '休假（全天）', TRUE, 7, '#007bff'),
                                                                                                        (2, '半休', '休假（半天）', TRUE, 1, '#6c757d'),
                                                                                                        (3, '特休', '特別休假', TRUE, 14, '#28a745'),
                                                                                                        (4, '病假', '因病請假', TRUE, 3, '#dc3545'),
                                                                                                        (5, '事假', '因事請假', TRUE, 3, '#ffc107'),
                                                                                                        (6, '公差', '公務差遣', TRUE, 7, '#fd7e14'),
                                                                                                        (7, '受訓', '參加訓練', TRUE, 30, '#6f42c1')
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            description = EXCLUDED.description,
                            requires_approval = EXCLUDED.requires_approval,
                            max_duration_days = EXCLUDED.max_duration_days,
                            color_code = EXCLUDED.color_code;

-- 點名時間管理
INSERT INTO roll_call_time (id, name, time_from, time_to, weekday, is_active, description, sort_order) VALUES
                                                                                                           (1, '早點名', '08:00:00', '08:30:00', '1,2,3,4,5', TRUE, '平日早點名', 1),
                                                                                                           (2, '午點名', '13:00:00', '13:15:00', '1,2,3,4,5', TRUE, '平日午點名', 2),
                                                                                                           (3, '晚點名', '21:00:00', '21:30:00', '1,2,3,4,5,6,7', TRUE, '每日晚點名', 3),
                                                                                                           (4, '假日點名', '09:00:00', '09:30:00', '6,7', TRUE, '假日點名', 4)
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            time_from = EXCLUDED.time_from,
                            time_to = EXCLUDED.time_to,
                            weekday = EXCLUDED.weekday,
                            is_active = EXCLUDED.is_active,
                            description = EXCLUDED.description,
                            sort_order = EXCLUDED.sort_order;

-- =============================================
-- 步驟 2: 組織架構（必須在 people 之前）
-- =============================================

INSERT INTO "group" (id, name, parent_id, level, leader_id, description) VALUES
                                                                             (1, '旅部', NULL, 0, NULL, '旅部直屬單位'),
                                                                             (2, '旅部排', 1, 1, NULL, '旅部排'),
                                                                             (3, '第一營', NULL, 0, NULL, '第一營'),
                                                                             (4, '第一連', 3, 1, NULL, '第一營第一連'),
                                                                             (5, '第一排', 4, 2, NULL, '第一連第一排'),
                                                                             (6, '第一班', 5, 3, NULL, '第一排第一班')
    ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
                            parent_id = EXCLUDED.parent_id,
                            level = EXCLUDED.level,
                            description = EXCLUDED.description;

-- =============================================
-- 步驟 3: 系統設定
-- =============================================

INSERT INTO system_setting (key, value, value_type, description, is_public) VALUES
                                                                                ('invitation_expiry_days', '7', 'number', '邀請連結有效天數', FALSE),
                                                                                ('require_email_verification', 'true', 'boolean', '是否需要電子郵件驗證', FALSE),
                                                                                ('default_role_id', '1', 'number', '預設權限角色 ID', FALSE),
                                                                                ('system_name', '軍用點名系統', 'string', '系統名稱', TRUE),
                                                                                ('max_login_attempts', '5', 'number', '最大登入嘗試次數', FALSE),
                                                                                ('session_timeout_hours', '24', 'number', '登入階段逾時（小時）', FALSE),
                                                                                ('base_url', 'https://your-app.com', 'string', '系統基礎 URL（用於產生邀請連結）', FALSE)
    ON CONFLICT (key) DO UPDATE SET
                             value = EXCLUDED.value,
                             value_type = EXCLUDED.value_type,
                             description = EXCLUDED.description,
                             is_public = EXCLUDED.is_public;

-- =============================================
-- 步驟 4: 重設序列
-- =============================================

SELECT setval('rank_type_id_seq', (SELECT COALESCE(MAX(id), 0) FROM rank_type));
SELECT setval('rank_id_seq', (SELECT COALESCE(MAX(id), 0) FROM rank));
SELECT setval('branch_of_service_id_seq', (SELECT COALESCE(MAX(id), 0) FROM branch_of_service));
SELECT setval('permission_role_id_seq', (SELECT COALESCE(MAX(id), 0) FROM permission_role));
SELECT setval('roll_call_status_type_id_seq', (SELECT COALESCE(MAX(id), 0) FROM roll_call_status_type));
SELECT setval('activity_type_id_seq', (SELECT COALESCE(MAX(id), 0) FROM activity_type));
SELECT setval('roll_call_time_id_seq', (SELECT COALESCE(MAX(id), 0) FROM roll_call_time));
SELECT setval('group_id_seq', (SELECT COALESCE(MAX(id), 0) FROM "group"));

COMMIT;

-- =============================================
-- 完成訊息
-- =============================================

DO $$
BEGIN
    RAISE NOTICE '=============================================';
    RAISE NOTICE '✅ 初始化完成！';
    RAISE NOTICE '=============================================';
    RAISE NOTICE '📊 資料統計:';
    RAISE NOTICE '  - 位階類型: % 筆', (SELECT COUNT(*) FROM rank_type);
    RAISE NOTICE '  - 位階管理: % 筆', (SELECT COUNT(*) FROM rank);
    RAISE NOTICE '  - 官科: % 筆', (SELECT COUNT(*) FROM branch_of_service);
    RAISE NOTICE '  - 權限角色: % 筆', (SELECT COUNT(*) FROM permission_role);
    RAISE NOTICE '  - 點名狀態類型: % 筆', (SELECT COUNT(*) FROM roll_call_status_type);
    RAISE NOTICE '  - 活動類型: % 筆', (SELECT COUNT(*) FROM activity_type);
    RAISE NOTICE '  - 點名時間管理: % 筆', (SELECT COUNT(*) FROM roll_call_time);
    RAISE NOTICE '  - 組織架構: % 筆', (SELECT COUNT(*) FROM "group");
    RAISE NOTICE '  - 系統設定: % 筆', (SELECT COUNT(*) FROM system_setting);
    RAISE NOTICE '=============================================';
    RAISE NOTICE '📝 下一步：';
    RAISE NOTICE '  1. 在 Supabase Auth 建立管理員使用者';
    RAISE NOTICE '  2. 取得 Auth UUID';
    RAISE NOTICE '  3. 執行建立管理員腳本';
    RAISE NOTICE '=============================================';
END $$;
