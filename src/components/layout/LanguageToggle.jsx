import { useLanguage } from './LanguageProvider.jsx'
import './LanguageToggle.css'

/**
 * Renders the English/French locale switch.
 * @returns {import('react').ReactElement}
 */
export default function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="language-toggle" role="group" aria-label={t('accessibility.language')}>
      <button
        className="language-toggle__option"
        type="button"
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
      <button
        className="language-toggle__option"
        type="button"
        aria-pressed={language === 'fr'}
        onClick={() => setLanguage('fr')}
      >
        FR
      </button>
    </div>
  )
}
