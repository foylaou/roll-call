// src/pages/admin/UserManagementPage.tsx
import { useState } from 'react'
import { Badge, Button, Card, Input, Modal, Select, Table } from '../../components/common'
import type { TableColumn } from '../../types'
import { MainLayout } from "../../components/layout"

export const UserManagementPage = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedUser, setSelectedUser] = useState<any>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    // 模擬資料
    const mockUsers = [
        {
            id: 1,
            name: '王小明',
            email: 'wang@example.com',
            rank_name: '上兵',
            group_name: '第一排',
            role_name: '一般回報人員',
            is_active: true,
        },
        {
            id: 2,
            name: '李大華',
            email: 'li@example.com',
            rank_name: '中士',
            group_name: '第一排',
            role_name: '排長',
            is_active: true,
        },
    ]

    const columns: TableColumn<string>[] = [
        { key: 'name', label: '姓名' },
        { key: 'email', label: 'Email' },
        { key: 'rank_name', label: '位階' },
        { key: 'group_name', label: '排組' },
        { key: 'role_name', label: '角色' },
        {
            key: 'is_active',
            label: '狀態',
            render: (value) => (
                <Badge variant={value ? 'success' : 'error'}>
                    {value ? '啟用' : '停用'}
                </Badge>
            ),
        },
        {
            key: 'id',
            label: '操作',
            render: (_value, record) => (
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                        setSelectedUser(record)
                        setIsModalOpen(true)
                    }}
                >
                    編輯
                </Button>
            ),
        },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">使用者管理</h1>
                    <Button variant="primary">+ 新增使用者</Button>
                </div>

                <Card>
                    <div className="mb-4">
                        <Input
                            placeholder="搜尋姓名或 Email"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Table columns={columns} data={mockUsers} />
                </Card>

                {/* 編輯 Modal */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="編輯使用者"
                >
                    {selectedUser && (
                        <div className="space-y-4">
                            <Input label="姓名" value={selectedUser.name} disabled />
                            <Input label="Email" value={selectedUser.email} disabled />
                            <Select
                                label="角色"
                                value="1"
                                options={[
                                    { value: '1', label: '一般回報人員' },
                                    { value: '2', label: '值星' },
                                    { value: '3', label: '排長' },
                                    { value: '6', label: '系統管理員' },
                                ]}
                            />
                            <Select
                                label="狀態"
                                value={selectedUser.is_active ? 'true' : 'false'}
                                options={[
                                    { value: 'true', label: '啟用' },
                                    { value: 'false', label: '停用' },
                                ]}
                            />
                            <div className="flex gap-2 justify-end">
                                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                                    取消
                                </Button>
                                <Button variant="primary">儲存</Button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </MainLayout>
    )
}
