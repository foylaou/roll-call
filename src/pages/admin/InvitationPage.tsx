// src/pages/admin/InvitationPage.tsx
import {useState} from "react";
import type {TableColumn} from "../../types";
import {Badge, Button, Card, Input, Modal, Select, Table} from "../../components/common";
import {MainLayout} from "../../components/layout";

export const InvitationPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        group_id: '',
        rank_id: '',
        role_id: '',
    })

    const mockInvitations = [
        {
            id: 1,
            email: 'newuser@example.com',
            name: '張三',
            role_name: '一般回報人員',
            status: '待註冊',
            invited_at: '2025-11-20',
            expires_at: '2025-11-27',
        },
    ]

    const columns: TableColumn<string>[] = [
        { key: 'name', label: '姓名' },
        { key: 'email', label: 'Email' },
        { key: 'role_name', label: '角色' },
        {
            key: 'status',
            label: '狀態',
            render: (value) => <Badge variant="warning">{value}</Badge>,
        },
        { key: 'invited_at', label: '邀請日期' },
        { key: 'expires_at', label: '過期日期' },
        {
            key: 'id',
            label: '操作',
            render: () => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                        複製連結
                    </Button>
                    <Button size="sm" variant="error" outline>
                        取消
                    </Button>
                </div>
            ),
        },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">邀請管理</h1>
                    <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                        + 發送邀請
                    </Button>
                </div>

                <Card title="邀請列表">
                    <Table columns={columns} data={mockInvitations} />
                </Card>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="發送邀請"
                >
                    <form className="space-y-4">
                        <Input
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, email: e.target.value }))
                            }
                            placeholder="user@example.com"
                        />
                        <Input
                            label="姓名"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, name: e.target.value }))
                            }
                        />
                        <Select
                            label="排組"
                            value={formData.group_id}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, group_id: e.target.value }))
                            }
                            options={[
                                { value: '1', label: '旅部' },
                                { value: '5', label: '第一排' },
                            ]}
                        />
                        <Select
                            label="位階"
                            value={formData.rank_id}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, rank_id: e.target.value }))
                            }
                            options={[
                                { value: '1', label: '二兵' },
                                { value: '3', label: '上兵' },
                            ]}
                        />
                        <Select
                            label="角色"
                            value={formData.role_id}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, role_id: e.target.value }))
                            }
                            options={[
                                { value: '1', label: '一般回報人員' },
                                { value: '2', label: '值星' },
                            ]}
                        />
                        <div className="flex gap-2 justify-end">
                            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                                取消
                            </Button>
                            <Button variant="primary">發送邀請</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MainLayout>
    )
}
