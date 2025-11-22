
// src/pages/leader/ReportsPage.tsx


import {MainLayout} from "../../components/layout";
import {Card} from "../../components/common";

export const ReportsPage = () => {
    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">報表</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card title="本週出勤統計">
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>星期一</span>
                                <span className="font-semibold">95%</span>
                            </div>
                            <div className="flex justify-between">
                                <span>星期二</span>
                                <span className="font-semibold">92%</span>
                            </div>
                            <div className="flex justify-between">
                                <span>星期三</span>
                                <span className="font-semibold">98%</span>
                            </div>
                            <div className="flex justify-between">
                                <span>星期四</span>
                                <span className="font-semibold">94%</span>
                            </div>
                            <div className="flex justify-between">
                                <span>星期五</span>
                                <span className="font-semibold">96%</span>
                            </div>
                        </div>
                    </Card>

                    <Card title="請假統計">
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>病假</span>
                                <span className="font-semibold">3 次</span>
                            </div>
                            <div className="flex justify-between">
                                <span>事假</span>
                                <span className="font-semibold">2 次</span>
                            </div>
                            <div className="flex justify-between">
                                <span>公差</span>
                                <span className="font-semibold">5 次</span>
                            </div>
                            <div className="flex justify-between">
                                <span>休假</span>
                                <span className="font-semibold">8 次</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </MainLayout>
    )
}
