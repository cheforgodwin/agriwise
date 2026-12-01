import { useLanguage } from '../layout/LanguageProvider.jsx'
import './EmptyState.css'

/**
 * Renders a localized empty state with optional caller-provided content.
 * @param {{title?: string, description?: string, children?: import('react').ReactNode}} props
 * @returns {import('react').ReactElement}
 */
export default function EmptyState({ title, description, children }) {
  const { t } = useLanguage()

  return (
    <section className="ui-empty-state">
      <h2 className="ui-empty-state__title">{title || t('ui.emptyTitle')}</h2>
      <p className="ui-empty-state__description">{description || t('ui.emptyDescription')}</p>
      {children && <div className="ui-empty-state__action">{children}</div>}
    </section>
  )
}
