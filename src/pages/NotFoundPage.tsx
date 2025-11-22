// src/pages/NotFoundPage.tsx
import { Link } from 'react-router'
import { Button, Card } from '../components/common'
import { ROUTES } from '../config/routes'

export const NotFoundPage = () => {
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <Card className="w-full max-w-md text-center">
                <div className="text-6xl mb-4">404</div>
                <h2 className="text-2xl font-bold mb-2">找不到頁面</h2>
                <p className="text-base-content/60 mb-6">
                    抱歉，您訪問的頁面不存在
                </p>
                <Link to={ROUTES.ROOT}>
                    <Button variant="primary">返回首頁</Button>
                </Link>
            </Card>
        </div>
    )
}

// src/pages/UnauthorizedPage.tsx
export const UnauthorizedPage = () => {
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <Card className="w-full max-w-md text-center">
                <div className="text-6xl mb-4">403</div>
                <h2 className="text-2xl font-bold mb-2">權限不足</h2>
                <p className="text-base-content/60 mb-6">
                    抱歉，您沒有權限訪問此頁面
                </p>
                <Link to={ROUTES.ROOT}>
                    <Button variant="primary">返回首頁</Button>
                </Link>
            </Card>
        </div>
    )
}
