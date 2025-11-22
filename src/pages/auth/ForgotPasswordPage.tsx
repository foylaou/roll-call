// src/pages/auth/ForgotPasswordPage.tsx
import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../hooks'
import { AuthLayout } from '../../components/layout'
import { Button, Input } from '../../components/common'
import { validateEmail } from '../../utils'
import { ROUTES } from '../../config/routes'

export const ForgotPasswordPage = () => {
    const { resetPassword } = useAuth()
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const validation = validateEmail(email)
        if (!validation.valid) {
            setError(validation.message || '')
            return
        }

        setIsLoading(true)
        try {
            await resetPassword(email)
            setIsSuccess(true)
        } catch (error) {
            console.log(error)
            // 錯誤已在 useAuth 中處理
        } finally {
            setIsLoading(false)
        }
    }

    if (isSuccess) {
        return (
            <AuthLayout title="郵件已發送">
                <div className="text-center py-8">
                    <div className="text-6xl mb-4">✉️</div>
                    <p className="mb-6">
                        密碼重設連結已發送至您的信箱，請查收並按照指示重設密碼。
                    </p>
                    <Link to={ROUTES.AUTH.LOGIN}>
                        <Button variant="primary">返回登入</Button>
                    </Link>
                </div>
            </AuthLayout>
        )
    }

    return (
        <AuthLayout title="忘記密碼" subtitle="輸入您的 Email，我們將發送重設連結">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Email"
                    type="email"
                    name="email"
                    placeholder="請輸入註冊時使用的 Email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                        setError('')
                    }}
                    error={error}
                    autoComplete="email"
                />

                <Button type="submit" variant="primary" fullWidth loading={isLoading}>
                    發送重設連結
                </Button>
            </form>

            <div className="text-center mt-4">
                <Link to={ROUTES.AUTH.LOGIN} className="link link-primary text-sm">
                    返回登入
                </Link>
            </div>
        </AuthLayout>
    )
}
