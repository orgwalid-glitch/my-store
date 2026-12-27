
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/ui/AuthForm'
import { useAuth } from '../hooks/useAuth'
import { useLanguage } from '../hooks/useLanguage'

function Login() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from?.pathname ?? '/'

  const handleLogin = async (values) => {
    await login(values)
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <AuthForm
        mode="login"
        onSubmit={handleLogin}
        footer={
          <>
            {t('auth.login.noAccount')}{' '}
            <Link to="/register" className="font-medium text-blue-600 hover:underline">
              {t('nav.register')}
            </Link>
          </>
        }
      />
    </div>
  )
}

export default Login
