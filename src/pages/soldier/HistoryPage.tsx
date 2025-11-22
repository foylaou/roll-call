// src/pages/soldier/HistoryPage.tsx
import { useState } from 'react'
import { MainLayout } from '../../components/layout'
import { Card, Input, Table, Badge } from '../../components/common'
import { useRollCall } from '../../hooks'
import { formatDate, getThisMonth } from '../../utils'
import type { TableColumn } from '../../types'

export const HistoryPage = () => {
    const { rollCallHistory, loadHistory, isLoading } = useRollCall()
    const { start, end } = getThisMonth()

    const [dateFrom, setDateFrom] = useState(start)
    const [dateTo, setDateTo] = useState(end)

    const handleSearch = () => {
        loadHistory(dateFrom, dateTo)
    }

    const columns: TableColumn<string>[] = [
        {
            key: 'date',
            label: '日期',
            render: (value) => formatDate(value.toString()),
        },
        {
            key: 'roll_call_time_name',
            label: '時段',
        },
        {
            key: 'status',
            label: '狀態',
            render: (value) => (
                <Badge
                    variant={
                        value === '出席' ? 'success' : value === '請假' ? 'warning' : 'error'
                    }
                >
                    {value}
                </Badge>
            ),
        },
        {
            key: 'reason',
            label: '原因',
            render: (value) => value || '-',
        },
        {
            key: 'created_at',
            label: '提交時間',
            render: (value) => formatDate(value.toString(), 'YYYY-MM-DD HH:mm'),
        },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">歷史記錄</h1>

                {/* 搜尋條件 */}
                <Card>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input
                            label="開始日期"
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                        />
                        <Input
                            label="結束日期"
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                        />
                        <div className="flex items-end">
                            <button className="btn btn-primary w-full" onClick={handleSearch}>
                                查詢
                            </button>
                        </div>
                    </div>
                </Card>

                {/* 記錄列表 */}
                <Card title="點名記錄">
                    <Table
                        columns={columns}
                        data={rollCallHistory}
                        loading={isLoading}
                        emptyText="查無記錄"
                    />
                </Card>
            </div>
        </MainLayout>
    )
}
