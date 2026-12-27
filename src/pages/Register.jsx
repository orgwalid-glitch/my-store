
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/ui/AuthForm'
import { useAuth } from '../hooks/useAuth'
import { useLanguage } from '../hooks/useLanguage'

function Register() {
  const { register } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const handleRegister = async (values) => {
    await register(values)
    navigate('/', { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <AuthForm
        mode="register"
        onSubmit={handleRegister}
        footer={
          <>
            {t('auth.register.hasAccount')}{' '}
            <Link to="/login" className="font-medium text-blue-600 hover:underline">
              {t('nav.login')}
            </Link>
          </>
        }
      />
    </div>
  )
}

export default Register
