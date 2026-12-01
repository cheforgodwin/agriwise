import LanguageToggle from './LanguageToggle.jsx'
import { useLanguage } from './LanguageProvider.jsx'
import './Navbar.css'

/**
 * Reads the current browser session without exposing unauthenticated account actions.
 * @returns {{role?: string} | null}
 */
function readDashboardSession() {
  const token = window.localStorage.getItem('agriwiseToken')
  const savedUser = window.localStorage.getItem('agriwiseUser')
  if (!token || !savedUser) return null

  try {
    const user = JSON.parse(savedUser)
    if (!user || typeof user !== 'object') return null
    return user
  } catch (error) {
    if (error instanceof SyntaxError) return null
    throw error
  }
}

/**
 * Returns the dashboard destination for a canonical account role.
 * @param {string | undefined} role
 * @returns {string}
 */
function dashboardPath(role) {
  if (role === 'seller') return '/seller/dashboard'
  if (role === 'buyer') return '/buyer/dashboard'
  if (role === 'admin') return '/admin/dashboard'
  return '/dashboard'
}

/**
 * Returns the localized dashboard link label for an account role.
 * @param {string | undefined} role
 * @param {(key: string) => string} t
 * @returns {string}
 */
function dashboardLabel(role, t) {
  if (role === 'seller') return t('navigation.sellerDashboard')
  if (role === 'buyer') return t('navigation.buyerDashboard')
  if (role === 'admin') return t('navigation.adminDashboard')
  return t('navigation.dashboard')
}

/**
 * Renders the responsive primary navigation and role-aware account link.
 * @returns {import('react').ReactElement}
 */
export default function Navbar() {
  const { t } = useLanguage()
  const user = readDashboardSession()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="/" aria-label="Agriwise">
          <img src="/logo.svg" alt="" width="148" height="38" />
        </a>

        <div className="site-navigation">
          <input
            className="site-navigation__checkbox"
            id="site-menu-toggle"
            type="checkbox"
            aria-controls="primary-navigation"
          />
          <label className="site-navigation__toggle" htmlFor="site-menu-toggle">
            <span className="site-navigation__icon" aria-hidden="true" />
            <span>{t('navigation.openMenu')}</span>
          </label>
          <nav
            className="site-navigation__links"
            id="primary-navigation"
            aria-label={t('accessibility.primaryNavigation')}
          >
            <a href="/">{t('navigation.home')}</a>
            <a href="/marketplace">{t('navigation.marketplace')}</a>
            <details className="site-navigation__group">
              <summary>{t('navigation.cropGuide')}</summary>
              <div className="site-navigation__submenu">
                <a href="/crop-calendar">{t('navigation.cropCalendar')}</a>
                <a href="/plant-diseases">{t('navigation.plantDiseases')}</a>
              </div>
            </details>
            <details className="site-navigation__group">
              <summary>{t('navigation.fertilizerAndShops')}</summary>
              <div className="site-navigation__submenu">
                <a href="/fertilizer-guide">{t('navigation.fertilizerGuide')}</a>
                <a href="/agro-shops">{t('navigation.agroShops')}</a>
              </div>
            </details>
            <a href="/prices">{t('navigation.prices')}</a>
            <div className="site-navigation__mobile-tools">
              <a className="site-navigation__account" href={user ? dashboardPath(user.role) : '/login'}>
                {user ? dashboardLabel(user.role, t) : t('navigation.login')}
              </a>
            </div>
          </nav>
        </div>

        <div className="site-header__tools">
          <a className="site-navigation__account" href={user ? dashboardPath(user.role) : '/login'}>
            {user ? dashboardLabel(user.role, t) : t('navigation.login')}
          </a>
          <LanguageToggle />
        </div>
      </div>
    </header>
  )
}
