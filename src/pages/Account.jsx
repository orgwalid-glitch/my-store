import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Container from '../components/layout/Container'
import { useAuth } from '../hooks/useAuth'
import { useLanguage } from '../hooks/useLanguage'

function Account() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <Container>
        <Card className="mx-auto max-w-md">
          <h1 className="text-2xl font-bold text-slate-900">{t('account.title')}</h1>
          <dl className="mt-6 space-y-3">
            <div>
              <dt className="text-sm text-slate-500">{t('auth.name')}</dt>
              <dd className="font-medium text-slate-900">{user.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">{t('auth.email')}</dt>
              <dd className="font-medium text-slate-900">{user.email}</dd>
            </div>
          </dl>
          <div className="mt-8 flex gap-2">
            <Link to="/">
              <Button variant="outline">{t('account.backHome')}</Button>
            </Link>
            <Button onClick={logout}>{t('account.logout')}</Button>
          </div>
        </Card>
      </Container>
    </div>
  )
}

export default Account
