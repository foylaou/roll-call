
// src/pages/admin/SystemSettingsPage.tsx
import {useState} from "react";
import {MainLayout} from "../../components/layout";
import {Button, Card, Input} from "../../components/common";

export const SystemSettingsPage = () => {
    const [settings, setSettings] = useState({
        system_name: '軍用點名系統',
        invitation_expiry_days: '7',
        max_login_attempts: '5',
        session_timeout_hours: '24',
    })

    const handleChange = (key: string, value: string) => {
        setSettings((prev) => ({ ...prev, [key]: value }))
    }

    const handleSave = () => {
        console.log('Saving settings:', settings)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">系統設定</h1>

                <Card title="基本設定">
                    <div className="space-y-4">
                        <Input
                            label="系統名稱"
                            value={settings.system_name}
                            onChange={(e) => handleChange('system_name', e.target.value)}
                        />
                        <Input
                            label="邀請連結有效天數"
                            type="number"
                            value={settings.invitation_expiry_days}
                            onChange={(e) =>
                                handleChange('invitation_expiry_days', e.target.value)
                            }
                        />
                        <Input
                            label="最大登入嘗試次數"
                            type="number"
                            value={settings.max_login_attempts}
                            onChange={(e) =>
                                handleChange('max_login_attempts', e.target.value)
                            }
                        />
                        <Input
                            label="登入階段逾時（小時）"
                            type="number"
                            value={settings.session_timeout_hours}
                            onChange={(e) =>
                                handleChange('session_timeout_hours', e.target.value)
                            }
                        />
                        <div className="flex justify-end">
                            <Button variant="primary" onClick={handleSave}>
                                儲存設定
                            </Button>
                        </div>
                    </div>
                </Card>

                <Card title="安全設定">
                    <div className="space-y-4">
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">需要 Email 驗證</span>
                                <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                            </label>
                        </div>
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">啟用雙因素驗證</span>
                                <input type="checkbox" className="toggle toggle-primary" />
                            </label>
                        </div>
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">記錄登入歷史</span>
                                <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                            </label>
                        </div>
                    </div>
                </Card>

                <Card title="通知設定">
                    <div className="space-y-4">
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">發送點名提醒</span>
                                <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                            </label>
                        </div>
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">發送請假審核通知</span>
                                <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                            </label>
                        </div>
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">發送系統更新通知</span>
                                <input type="checkbox" className="toggle toggle-primary" />
                            </label>
                        </div>
                    </div>
                </Card>
            </div>
        </MainLayout>
    )
}
