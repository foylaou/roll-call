// src/pages/admin/OrganizationPage.tsx
import { MainLayout } from '../../components/layout'
import { Card, Button, Input, Modal } from '../../components/common'
import { useState } from 'react'

export const OrganizationPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedGroup, setSelectedGroup] = useState<any>(null)

    const mockGroups = [
        { id: 1, name: '旅部', level: 0, parent_name: null },
        { id: 2, name: '旅部排', level: 1, parent_name: '旅部' },
        { id: 3, name: '第一營', level: 0, parent_name: null },
        { id: 4, name: '第一連', level: 1, parent_name: '第一營' },
        { id: 5, name: '第一排', level: 2, parent_name: '第一連' },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">組織架構</h1>
                    <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                        + 新增排組
                    </Button>
                </div>

                <Card title="組織架構樹">
                    <div className="space-y-2">
                        {mockGroups.map((group) => (
                            <div
                                key={group.id}
                                className={`p-3 bg-base-200 rounded-lg flex justify-between items-center`}
                                style={{ marginLeft: `${group.level * 20}px` }}
                            >
                                <div>
                                    <p className="font-semibold">{group.name}</p>
                                    {group.parent_name && (
                                        <p className="text-sm text-base-content/60">
                                            上層：{group.parent_name}
                                        </p>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => {
                                            setSelectedGroup(group)
                                            setIsModalOpen(true)
                                        }}
                                    >
                                        編輯
                                    </Button>
                                    <Button size="sm" variant="error" outline>
                                        刪除
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false)
                        setSelectedGroup(null)
                    }}
                    title={selectedGroup ? '編輯排組' : '新增排組'}
                >
                    <form className="space-y-4">
                        <Input
                            label="排組名稱"
                            defaultValue={selectedGroup?.name || ''}
                            placeholder="例：第二排"
                        />
                        <Input
                            label="層級"
                            type="number"
                            defaultValue={selectedGroup?.level || 0}
                            helperText="0=營級, 1=連級, 2=排級, 3=班級"
                        />
                        <Input
                            label="說明"
                            placeholder="排組說明"
                        />
                        <div className="flex gap-2 justify-end">
                            <Button
                                variant="ghost"
                                onClick={() => {
                                    setIsModalOpen(false)
                                    setSelectedGroup(null)
                                }}
                            >
                                取消
                            </Button>
                            <Button variant="primary">
                                {selectedGroup ? '更新' : '新增'}
                            </Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MainLayout>
    )
}

