import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'
import PageHeader from '../ui/PageHeader.jsx'
import { useLanguage } from './LanguageProvider.jsx'
import PublicLayout from './PublicLayout.jsx'
import './InformationPage.css'

/**
 * Renders bilingual information while a destination's full feature is being built.
 * @param {{pageKey: string}} props
 * @returns {import('react').ReactElement}
 */
export default function InformationPage({ pageKey }) {
  const { t } = useLanguage()

  return (
    <PublicLayout>
      <main className="information-page page-container">
        <PageHeader
          title={t(`pages.${pageKey}.title`)}
          description={t(`pages.${pageKey}.description`)}
        />
        <Card className="information-page__card">
          <Badge tone="warning">{t('pages.statusLabel')}</Badge>
          <p className="information-page__details">{t(`pages.${pageKey}.details`)}</p>
          <p className="information-page__notice">{t('pages.statusNotice')}</p>
          <a className="ui-button ui-button--primary" href="/">
            {t('pages.backHome')}
          </a>
        </Card>
      </main>
    </PublicLayout>
  )
}
