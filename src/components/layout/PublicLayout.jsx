import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { useLanguage } from './LanguageProvider.jsx'
import './PublicLayout.css'

/**
 * Adds the shared public navigation and footer around a page.
 * @param {{children: import('react').ReactNode}} props
 * @returns {import('react').ReactElement}
 */
export default function PublicLayout({ children }) {
  const { t } = useLanguage()

  return (
    <div className="public-layout">
      <a className="public-layout__skip-link" href="#main-content">
        {t('accessibility.skipToContent')}
      </a>
      <Navbar />
      <div className="public-layout__content" id="main-content" tabIndex="-1">
        {children}
      </div>
      <Footer />
    </div>
  )
}
