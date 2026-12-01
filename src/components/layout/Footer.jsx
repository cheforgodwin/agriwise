import { useLanguage } from './LanguageProvider.jsx'
import './Footer.css'

/**
 * Renders the shared site footer.
 * @returns {import('react').ReactElement}
 */
export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a className="site-footer__brand" href="/" aria-label="Agriwise">
          <img src="/logo.svg" alt="" width="132" height="34" loading="lazy" />
        </a>
        <p className="site-footer__tagline">{t('footer.tagline')}</p>
        <nav className="site-footer__links" aria-label={t('accessibility.primaryNavigation')}>
          <a href="/marketplace">{t('footer.marketplace')}</a>
          <a href="/prices">{t('footer.prices')}</a>
          <a href="mailto:hello@agriwise.com">{t('footer.contact')}</a>
        </nav>
        <small className="site-footer__copyright">
          © {new Date().getFullYear()} Agriwise. {t('footer.copyright')}
        </small>
      </div>
    </footer>
  )
}
