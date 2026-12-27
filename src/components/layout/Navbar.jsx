
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Menu, X } from 'lucide-react'
import Button from '../ui/Button'
import Container from './Container'
import { useLanguage } from '../../hooks/useLanguage'
import { useAuth } from '../../hooks/useAuth'

const navLinks = [
  { id: 'features', labelKey: 'nav.features', href: '/#features' },
  { id: 'about', labelKey: 'nav.about', href: '/#about' },
  { id: 'contact', labelKey: 'nav.contact', href: '/#contact' },
]

function AuthButtons({ onNavigate }) {
  const { t } = useLanguage()
  const { isAuthenticated, logout } = useAuth()

  if (isAuthenticated) {
    return (
      <>
        <Link to="/account" onClick={onNavigate}>
          <Button variant="secondary" size="sm">{t('nav.account')}</Button>
        </Link>
        <Button size="sm" onClick={logout}>{t('nav.logout')}</Button>
      </>
    )
  }

  return (
    <>
      <Link to="/login" onClick={onNavigate}>
        <Button variant="secondary" size="sm">{t('nav.login')}</Button>
      </Link>
      <Link to="/register" onClick={onNavigate}>
        <Button size="sm">{t('nav.register')}</Button>
      </Link>
    </>
  )
}

function Navbar() {
  const { t, toggleLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600">
            {t('brand.name')}
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
              >
                {t(link.labelKey)}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="outline" size="sm" onClick={toggleLanguage}>
              <Globe className="h-4 w-4" />
              {t('language.switch')}
            </Button>
            <AuthButtons />
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="space-y-1 border-t border-slate-200 py-4 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={closeMenu}
                className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
              >
                {t(link.labelKey)}
              </a>
            ))}
            <div className="flex flex-wrap gap-2 pt-3">
              <Button variant="outline" size="sm" onClick={toggleLanguage}>
                <Globe className="h-4 w-4" />
                {t('language.switch')}
              </Button>
              <AuthButtons onNavigate={closeMenu} />
            </div>
          </div>
        )}
      </Container>
    </header>
  )
}

export default Navbar
