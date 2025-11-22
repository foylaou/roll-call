
// src/pages/soldier/ProfilePage.tsx
import { useState } from 'react'
import { useAuth } from '../../hooks'
import { userService } from '../../services'
import { useToast } from '../../hooks'
import { MainLayout } from "../../components/layout"
import {Card, Input} from "../../components/common";

export const ProfilePage = () => {
    const { profile } = useAuth()
    const toast = useToast()
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        mobile: profile?.mobile || '',
        line_id: profile?.line_id || '',
        nickname: profile?.nickname || '',
        emergency_contact: profile?.emergency_contact || '',
        emergency_phone: profile?.emergency_phone || '',
    })
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await userService.updateProfile(formData)
            if (response.success) {
                toast.success('更新成功')
                setIsEditing(false)
            } else {
                throw new Error(response.error?.toString() || '更新失敗')
            }
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message || '更新失敗')
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">個人資料</h1>
                    {!isEditing && (
                        <button
                            className="btn btn-primary"
                            onClick={() => setIsEditing(true)}
                        >
                            編輯資料
                        </button>
                    )}
                </div>

                <Card>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* 基本資料（不可編輯） */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">姓名</span>
                                </label>
                                <input
                                    className="input input-bordered"
                                    value={profile?.name || ''}
                                    disabled
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input
                                    className="input input-bordered"
                                    value={profile?.email || ''}
                                    disabled
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">排組</span>
                                </label>
                                <input
                                    className="input input-bordered"
                                    value={profile?.group_name || ''}
                                    disabled
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">位階</span>
                                </label>
                                <input
                                    className="input input-bordered"
                                    value={profile?.rank_name || ''}
                                    disabled
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">官科</span>
                                </label>
                                <input
                                    className="input input-bordered"
                                    value={profile?.branch_name || ''}
                                    disabled
                                />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">角色</span>
                                </label>
                                <input
                                    className="input input-bordered"
                                    value={profile?.role_name || ''}
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="divider">可編輯資料</div>

                        {/* 可編輯資料 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="手機號碼"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                disabled={!isEditing}
                                placeholder="0912345678"
                            />
                            <Input
                                label="LINE ID"
                                name="line_id"
                                value={formData.line_id}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                            <Input
                                label="暱稱"
                                name="nickname"
                                value={formData.nickname}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                            <div />
                            <Input
                                label="緊急聯絡人"
                                name="emergency_contact"
                                value={formData.emergency_contact}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                            <Input
                                label="緊急聯絡電話"
                                name="emergency_phone"
                                value={formData.emergency_phone}
                                onChange={handleChange}
                                disabled={!isEditing}
                                placeholder="0912345678"
                            />
                        </div>

                        {isEditing && (
                            <div className="flex gap-2 justify-end">
                                <button
                                    type="button"
                                    className="btn btn-ghost"
                                    onClick={() => setIsEditing(false)}
                                >
                                    取消
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isLoading}
                                >
                                    {isLoading ? '儲存中...' : '儲存'}
                                </button>
                            </div>
                        )}
                    </form>
                </Card>
            </div>
        </MainLayout>
    )
}
