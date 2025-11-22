// src/pages/auth/RegisterPage.tsx
import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router'
import { useAuth } from '../../hooks'
import { AuthLayout } from '../../components/layout'
import { Button, Input, Loading } from '../../components/common'
import { validatePassword, validateConfirmPassword } from '../../utils'
import { authService } from '../../services'
import { ROUTES } from '../../config/routes'

export const RegisterPage = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')
    const { register } = useAuth()

    const [invitation, setInvitation] = useState<any>(null)
    const [isLoadingInvitation, setIsLoadingInvitation] = useState(true)
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    })
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [isLoading, setIsLoading] = useState(false)

    // 驗證邀請 token
    useEffect(() => {
        if (!token) {
            setIsLoadingInvitation(false)
            return
        }

        authService.validateInvitationToken(token).then((response) => {
            if (response.success && response.data) {
                setInvitation(response.data)
            }
            setIsLoadingInvitation(false)
        })
    }, [token])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }))
        }
    }

    const validate = () => {
        const newErrors: Record<string, string> = {}

        const passwordValidation = validatePassword(formData.password)
        if (!passwordValidation.valid) {
            newErrors.password = passwordValidation.message || ''
        }

        const confirmValidation = validateConfirmPassword(
            formData.password,
            formData.confirmPassword
        )
        if (!confirmValidation.valid) {
            newErrors.confirmPassword = confirmValidation.message || ''
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validate() || !token) return

        setIsLoading(true)
        try {
            await register({
                token,
                password: formData.password,
                confirmPassword: formData.confirmPassword,
            })
        } catch (error) {
            console.error(error)
            // 錯誤已在 useAuth 中處理
        } finally {
            setIsLoading(false)
        }
    }

    if (isLoadingInvitation) {
        return <Loading fullScreen text="驗證邀請連結..." />
    }

    if (!token || !invitation) {
        return (
            <AuthLayout title="無效的邀請">
                <div className="text-center py-8">
                    <p className="text-error mb-4">邀請連結無效或已過期</p>
                    <Link to={ROUTES.AUTH.LOGIN}>
                        <Button variant="primary">返回登入</Button>
                    </Link>
                </div>
            </AuthLayout>
        )
    }

    return (
        <AuthLayout title="完成註冊" subtitle="設定您的密碼">
            <div className="mb-6 p-4 bg-base-200 rounded-lg">
                <p className="text-sm">
                    <strong>姓名：</strong>
                    {invitation.name}
                </p>
                <p className="text-sm">
                    <strong>Email：</strong>
                    {invitation.email}
                </p>
                <p className="text-sm">
                    <strong>排組：</strong>
                    {invitation.group?.name || '未指定'}
                </p>
                <p className="text-sm">
                    <strong>角色：</strong>
                    {invitation.role?.name || '未指定'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="密碼"
                    type="password"
                    name="password"
                    placeholder="請輸入密碼（至少 8 個字元）"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    autoComplete="new-password"
                />

                <Input
                    label="確認密碼"
                    type="password"
                    name="confirmPassword"
                    placeholder="請再次輸入密碼"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    autoComplete="new-password"
                />

                <Button type="submit" variant="primary" fullWidth loading={isLoading}>
                    完成註冊
                </Button>
            </form>

            <div className="text-center mt-4">
                <Link to={ROUTES.AUTH.LOGIN} className="link link-primary text-sm">
                    已有帳號？立即登入
                </Link>
            </div>
        </AuthLayout>
    )
}
