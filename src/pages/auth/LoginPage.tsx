import { Button, Card, Input } from '../../components/common'
import { useAuth } from '../../hooks'
import { AuthLayout } from '../../components/layout'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      alert('Please enter email and password')
      return
    }
    try {
      await login({ email, password })
    } catch (error) {
      alert((error as Error).message)
    }
  }

  return (
    <AuthLayout>
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="space-y-4">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              label="Email"
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              label="Password"
            />
          </div>
          <Button type="submit" className="w-full mt-6">
            Login
          </Button>
        </form>
        <div className="mt-4 text-center">
          <Link to="/auth/forgot-password">
            Forgot password?
          </Link>
        </div>
        <div className="mt-4 text-center">
          <p>
            Don't have an account?{' '}
            <Link to="/auth/register">
              Register here
            </Link>
          </p>
        </div>
      </Card>
    </AuthLayout>
  )
}
