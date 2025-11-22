// src/pages/soldier/RollCallPage.tsx
import { useState } from 'react'
import { MainLayout } from '../../components/layout'
import { Card, Button, Select, Input, Badge } from '../../components/common'
import { useRollCall } from '../../hooks'
import {  formatTime, getToday } from '../../utils'
import { ROLL_CALL_STATUS } from '../../config/constants'

export const RollCallPage = () => {
    const { todayRollCalls, rollCallTimes, submitRollCall, isLoading } = useRollCall()
    const [selectedTimeId, setSelectedTimeId] = useState('')
    const [status, setStatus] = useState('出席')
    const [reason, setReason] = useState('')
    const [remarks, setRemarks] = useState('')

    const today = getToday()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!selectedTimeId) {
            return
        }

        try {
            await submitRollCall({
                roll_call_time_id: parseInt(selectedTimeId),
                date: today,
                status,
                reason: reason || undefined,
                remarks: remarks || undefined,
            })

            // 重置表單
            setSelectedTimeId('')
            setStatus('出席')
            setReason('')
            setRemarks('')
        } catch (error) {
            console.log(error)
            // 錯誤已在 hook 中處理
        }
    }

    // 檢查是否已點名
    const isAlreadySubmitted = (timeId: number) => {
        return todayRollCalls.some((r) => r.roll_call_time_id === timeId)
    }

    const getStatusBadgeVariant = (status: string) => {
        switch (status) {
            case '出席':
                return 'success'
            case '請假':
                return 'warning'
            case '缺席':
                return 'error'
            default:
                return 'info'
        }
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">點名回報</h1>
                    <p className="text-base-content/60">{today}</p>
                </div>

                {/* 今日點名狀態 */}
                <Card title="今日點名狀態">
                    {todayRollCalls.length === 0 ? (
                        <div className="text-center py-8 text-base-content/60">
                            今日尚未點名
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {todayRollCalls.map((record) => (
                                <div
                                    key={record.id}
                                    className="p-4 bg-base-200 rounded-lg flex justify-between items-center"
                                >
                                    <div>
                                        <p className="font-semibold">
                                            {record.roll_call_time_name}
                                        </p>
                                        <p className="text-sm text-base-content/60">
                                            {formatTime(record.created_at)}
                                        </p>
                                        {record.reason && (
                                            <p className="text-sm text-base-content/60">
                                                原因：{record.reason}
                                            </p>
                                        )}
                                    </div>
                                    <Badge variant={getStatusBadgeVariant(record.status)}>
                                        {record.status}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* 點名表單 */}
                <Card title="提交點名">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Select
                            label="點名時段"
                            value={selectedTimeId}
                            onChange={(e) => setSelectedTimeId(e.target.value)}
                            options={rollCallTimes
                                .filter((time) => !isAlreadySubmitted(time.id))
                                .map((time) => ({
                                    value: time.id.toString(),
                                    label: `${time.name} (${formatTime(time.time_from)} - ${formatTime(time.time_to)})`,
                                    disabled: isAlreadySubmitted(time.id),
                                }))}
                            placeholder="請選擇點名時段"
                        />

                        <Select
                            label="出席狀態"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            options={Object.entries(ROLL_CALL_STATUS).map(([_key, value]) => ({
                                value,
                                label: value,
                            }))}
                        />

                        {status !== '出席' && (
                            <Input
                                label="原因說明"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="請輸入原因"
                            />
                        )}

                        <Input
                            label="備註（選填）"
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            placeholder="其他說明"
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            loading={isLoading}
                            disabled={!selectedTimeId}
                        >
                            提交點名
                        </Button>
                    </form>
                </Card>

                {/* 點名時間說明 */}
                <Card title="點名時間表">
                    <div className="space-y-2">
                        {rollCallTimes.map((time) => (
                            <div
                                key={time.id}
                                className="flex justify-between items-center p-3 bg-base-200 rounded-lg"
                            >
                                <div>
                                    <p className="font-semibold">{time.name}</p>
                                    <p className="text-sm text-base-content/60">
                                        {time.description}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-mono">
                                        {formatTime(time.time_from)} - {formatTime(time.time_to)}
                                    </p>
                                    {isAlreadySubmitted(time.id) && (
                                        <Badge variant="success" size="sm">
                                            已點名
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </MainLayout>
    )
}
