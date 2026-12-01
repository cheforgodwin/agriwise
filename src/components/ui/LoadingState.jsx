import { useLanguage } from '../layout/LanguageProvider.jsx'
import './LoadingState.css'

/**
 * Renders an accessible localized loading status.
 * @param {{label?: string}} props
 * @returns {import('react').ReactElement}
 */
export default function LoadingState({ label }) {
  const { t } = useLanguage()
  const statusLabel = label || t('ui.loading')

  return (
    <div className="ui-loading-state" role="status" aria-live="polite">
      <span className="ui-loading-state__indicator" aria-hidden="true" />
      <span>{statusLabel}</span>
    </div>
  )
}
