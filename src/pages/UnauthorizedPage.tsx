
// src/pages/UnauthorizedPage.tsx
import { Link } from 'react-router'
import { Button, Card } from '../components/common'
import { ROUTES } from '../config/routes'

export const UnauthorizedPage = () => {
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <Card className="w-full max-w-md text-center">
                <div className="text-6xl mb-4">🚫</div>
                <h2 className="text-2xl font-bold mb-2">權限不足</h2>
                <p className="text-base-content/60 mb-6">
                    抱歉，您沒有權限訪問此頁面
                </p>
                <div className="space-y-2">
                    <Link to={ROUTES.ROOT}>
                        <Button variant="primary" fullWidth>
                            返回首頁
                        </Button>
                    </Link>
                    <Link to={ROUTES.SOLDIER.DASHBOARD}>
                        <Button variant="ghost" fullWidth>
                            前往個人儀表板
                        </Button>
                    </Link>
                </div>
            </Card>
        </div>
    )
}
