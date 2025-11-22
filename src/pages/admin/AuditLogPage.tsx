// src/pages/admin/AuditLogPage.tsx
import type {TableColumn} from "../../types";
import {formatDate} from "../../utils";
import {MainLayout} from "../../components/layout";
import {Button, Card, Input, Table} from "../../components/common";

export const AuditLogPage = () => {
    const mockLogs = [
        {
            id: 1,
            user_name: '系統管理員',
            action: 'CREATE_USER',
            table_name: 'people',
            created_at: '2025-11-22 10:30:00',
            ip_address: '192.168.1.1',
        },
        {
            id: 2,
            user_name: '王小明',
            action: 'LOGIN',
            table_name: null,
            created_at: '2025-11-22 09:15:00',
            ip_address: '192.168.1.100',
        },
        {
            id: 3,
            user_name: '李大華',
            action: 'UPDATE_PROFILE',
            table_name: 'people',
            created_at: '2025-11-22 08:45:00',
            ip_address: '192.168.1.101',
        },
    ]

    const columns: TableColumn<string>[] = [
        { key: 'user_name', label: '使用者' },
        { key: 'action', label: '操作' },
        { key: 'table_name', label: '資料表', render: (value) => value || '-' },
        {
            key: 'created_at',
            label: '時間',
            render: (value) => formatDate(value, 'YYYY-MM-DD HH:mm:ss'),
        },
        { key: 'ip_address', label: 'IP 位址' },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">審計日誌</h1>

                <Card>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <Input label="開始日期" type="date" />
                        <Input label="結束日期" type="date" />
                        <div className="flex items-end">
                            <Button variant="primary" fullWidth>
                                查詢
                            </Button>
                        </div>
                    </div>

                    <Table
                        columns={columns}
                        data={mockLogs}
                        emptyText="查無日誌記錄"
                    />
                </Card>

                <Card title="日誌統計">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="stat bg-base-200 rounded-lg">
                            <div className="stat-title">今日操作</div>
                            <div className="stat-value text-primary">127</div>
                        </div>
                        <div className="stat bg-base-200 rounded-lg">
                            <div className="stat-title">登入次數</div>
                            <div className="stat-value text-info">45</div>
                        </div>
                        <div className="stat bg-base-200 rounded-lg">
                            <div className="stat-title">資料變更</div>
                            <div className="stat-value text-warning">23</div>
                        </div>
                        <div className="stat bg-base-200 rounded-lg">
                            <div className="stat-title">錯誤次數</div>
                            <div className="stat-value text-error">3</div>
                        </div>
                    </div>
                </Card>
            </div>
        </MainLayout>
    )
}
