
// src/pages/leader/TeamRollCallPage.tsx
import { useState } from 'react'
import { Badge, Card, Input, Select, Table } from '../../components/common'
import { getToday } from '../../utils'
import { MainLayout } from "../../components/layout"

export const TeamRollCallPage = () => {
    const [date, setDate] = useState(getToday())
    const [timeId, setTimeId] = useState('1')

    // 模擬資料
    const mockData = [
        { id: 1, name: '王小明', rank: '上兵', status: '出席' },
        { id: 2, name: '李大華', rank: '一兵', status: '請假', reason: '病假' },
        { id: 3, name: '張三', rank: '二兵', status: '出席' },
    ]

    const columns = [
        { key: 'name', label: '姓名' },
        { key: 'rank', label: '位階' },
        {
            key: 'status',
            label: '狀態',
            render: (value: string) => (
                <Badge variant={value === '出席' ? 'success' : 'warning'}>
                    {value}
                </Badge>
            ),
        },
        { key: 'reason', label: '原因', render: (value: string) => value || '-' },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">團隊點名管理</h1>

                <Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <Input
                            label="日期"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                        <Select
                            label="點名時段"
                            value={timeId}
                            onChange={(e) => setTimeId(e.target.value)}
                            options={[
                                { value: '1', label: '早點名' },
                                { value: '2', label: '午點名' },
                                { value: '3', label: '晚點名' },
                            ]}
                        />
                    </div>

                    <div className="stats shadow w-full mb-4">
                        <div className="stat">
                            <div className="stat-title">總人數</div>
                            <div className="stat-value text-primary">{mockData.length}</div>
                        </div>
                        <div className="stat">
                            <div className="stat-title">出席</div>
                            <div className="stat-value text-success">
                                {mockData.filter((d) => d.status === '出席').length}
                            </div>
                        </div>
                        <div className="stat">
                            <div className="stat-title">請假</div>
                            <div className="stat-value text-warning">
                                {mockData.filter((d) => d.status !== '出席').length}
                            </div>
                        </div>
                    </div>

                    <Table columns={columns} data={mockData} />
                </Card>
            </div>
        </MainLayout>
    )
}
