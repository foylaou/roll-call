// src/pages/soldier/ActivityPage.tsx
import { useState } from 'react'
import { MainLayout } from '../../components/layout'
import { Card, Button, Select, Input, Badge, Modal } from '../../components/common'
import { useActivity } from '../../hooks'
import { formatDate } from '../../utils'
import type { CreateActivityRequest } from '../../types'

export const ActivityPage = () => {
    const { myActivities, activityTypes, createActivity, cancelActivity, isLoading } =
        useActivity()

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState<CreateActivityRequest>({
        activity_type_id: 0,
        date_from: '',
        date_to: '',
        time_from: '',
        time_to: '',
        reason: '',
        destination: '',
        remarks: '',
    })
    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }))
        }
    }

    const validate = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.activity_type_id) {
            newErrors.activity_type_id = '請選擇活動類型'
        }
        if (!formData.date_from) {
            newErrors.date_from = '請選擇開始日期'
        }
        if (!formData.date_to) {
            newErrors.date_to = '請選擇結束日期'
        }
        if (!formData.reason) {
            newErrors.reason = '請輸入原因'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validate()) return

        try {
            await createActivity(formData)
            setIsModalOpen(false)
            // 重置表單
            setFormData({
                activity_type_id: 0,
                date_from: '',
                date_to: '',
                time_from: '',
                time_to: '',
                reason: '',
                destination: '',
                remarks: '',
            })
        } catch (error) {
            console.log(error)
            // 錯誤已在 hook 中處理
        }
    }

    const handleCancel = async (id: number) => {
        if (!confirm('確定要取消此申請嗎？')) return

        try {
            await cancelActivity(id)
        } catch (error) {
            console.log(error)
            // 錯誤已在 hook 中處理
        }
    }

    const getStatusBadgeVariant = (status: string) => {
        switch (status) {
            case '已核准':
                return 'success'
            case '待審核':
                return 'warning'
            case '已駁回':
                return 'error'
            case '已取消':
                return 'ghost'
            default:
                return 'neutral'
        }
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">請假申請</h1>
                        <p className="text-base-content/60">管理您的請假與活動申請</p>
                    </div>
                    <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                        + 新增申請
                    </Button>
                </div>

                {/* 申請列表 */}
                <Card title="我的申請">
                    {myActivities.length === 0 ? (
                        <div className="text-center py-8 text-base-content/60">
                            尚無申請記錄
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {myActivities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="p-4 bg-base-200 rounded-lg"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="font-semibold text-lg">
                                                {activity.activity_type_name}
                                            </h3>
                                            <p className="text-sm text-base-content/60">
                                                {formatDate(activity.date_from)} ~{' '}
                                                {formatDate(activity.date_to)}
                                            </p>
                                        </div>
                                        <Badge variant={getStatusBadgeVariant(activity.status)}>
                                            {activity.status}
                                        </Badge>
                                    </div>

                                    <div className="space-y-1 mb-3">
                                        <p className="text-sm">
                                            <strong>原因：</strong>
                                            {activity.reason}
                                        </p>
                                        {activity.destination && (
                                            <p className="text-sm">
                                                <strong>目的地：</strong>
                                                {activity.destination}
                                            </p>
                                        )}
                                        {activity.remarks && (
                                            <p className="text-sm">
                                                <strong>備註：</strong>
                                                {activity.remarks}
                                            </p>
                                        )}
                                        {activity.approver_name && (
                                            <p className="text-sm">
                                                <strong>審核者：</strong>
                                                {activity.approver_name}
                                            </p>
                                        )}
                                    </div>

                                    {activity.status === '待審核' && (
                                        <Button
                                            variant="error"
                                            size="sm"
                                            outline
                                            onClick={() => handleCancel(activity.id)}
                                        >
                                            取消申請
                                        </Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* 新增申請 Modal */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="新增申請"
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Select
                            label="活動類型"
                            name="activity_type_id"
                            value={formData.activity_type_id.toString()}
                            onChange={handleChange}
                            options={activityTypes.map((type) => ({
                                value: type.id.toString(),
                                label: type.name,
                            }))}
                            error={errors.activity_type_id}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="開始日期"
                                type="date"
                                name="date_from"
                                value={formData.date_from}
                                onChange={handleChange}
                                error={errors.date_from}
                            />
                            <Input
                                label="結束日期"
                                type="date"
                                name="date_to"
                                value={formData.date_to}
                                onChange={handleChange}
                                error={errors.date_to}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="開始時間（選填）"
                                type="time"
                                name="time_from"
                                value={formData.time_from || ''}
                                onChange={handleChange}
                            />
                            <Input
                                label="結束時間（選填）"
                                type="time"
                                name="time_to"
                                value={formData.time_to || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">原因</span>
                            </label>
                            <textarea
                                name="reason"
                                className="textarea textarea-bordered"
                                placeholder="請輸入申請原因"
                                value={formData.reason}
                                onChange={handleChange}
                                rows={3}
                            />
                            {errors.reason && (
                                <label className="label">
                  <span className="label-text-alt text-error">
                    {errors.reason}
                  </span>
                                </label>
                            )}
                        </div>

                        <Input
                            label="目的地（選填）"
                            name="destination"
                            value={formData.destination || ''}
                            onChange={handleChange}
                            placeholder="若外出請填寫目的地"
                        />

                        <Input
                            label="備註（選填）"
                            name="remarks"
                            value={formData.remarks || ''}
                            onChange={handleChange}
                            placeholder="其他說明"
                        />

                        <div className="flex gap-2 justify-end">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setIsModalOpen(false)}
                            >
                                取消
                            </Button>
                            <Button type="submit" variant="primary" loading={isLoading}>
                                送出申請
                            </Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MainLayout>
    )
}
