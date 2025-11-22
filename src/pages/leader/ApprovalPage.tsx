
// src/pages/leader/ApprovalPage.tsx
import {MainLayout} from "../../components/layout";
import {Badge, Card} from "../../components/common";

export const ApprovalPage = () => {
    const handleApprove = (id: number, status: string) => {
        console.log(`Approve ${id} with status ${status}`)
    }

    const mockApprovals = [
        {
            id: 1,
            name: '王小明',
            type: '病假',
            dateFrom: '2025-11-23',
            dateTo: '2025-11-23',
            reason: '感冒就醫',
        },
        {
            id: 2,
            name: '李大華',
            type: '事假',
            dateFrom: '2025-11-24',
            dateTo: '2025-11-25',
            reason: '家庭事務',
        },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">請假審核</h1>

                <Card title="待審核清單">
                    {mockApprovals.length === 0 ? (
                        <div className="text-center py-8 text-base-content/60">
                            無待審核項目
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {mockApprovals.map((item) => (
                                <div key={item.id} className="p-4 bg-base-200 rounded-lg">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h3 className="font-semibold text-lg">{item.name}</h3>
                                            <Badge variant="warning">{item.type}</Badge>
                                        </div>
                                    </div>
                                    <div className="space-y-1 mb-3">
                                        <p className="text-sm">
                                            <strong>日期：</strong>
                                            {item.dateFrom} ~ {item.dateTo}
                                        </p>
                                        <p className="text-sm">
                                            <strong>原因：</strong>
                                            {item.reason}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            className="btn btn-success btn-sm"
                                            onClick={() => handleApprove(item.id, '核准')}
                                        >
                                            核准
                                        </button>
                                        <button
                                            className="btn btn-error btn-sm"
                                            onClick={() => handleApprove(item.id, '駁回')}
                                        >
                                            駁回
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </MainLayout>
    )
}
