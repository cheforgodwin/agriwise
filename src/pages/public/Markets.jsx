import Card from '../../components/ui/Card.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import { useLanguage } from '../../components/layout/LanguageProvider.jsx'
import PublicLayout from '../../components/layout/PublicLayout.jsx'
import { featuredMarkets } from '../../services/data/markets.js'
import './Markets.css'

/**
 * Shows selected mapped market locations from across Cameroon.
 * @returns {import('react').ReactElement}
 */
export default function Markets() {
  const { t } = useLanguage()

  return (
    <PublicLayout>
      <main className="market-directory page-container">
        <PageHeader
          title={t('marketplace.title')}
          description={t('marketplace.description')}
        />
        <p className="market-directory__notice">{t('marketplace.notice')}</p>
        <section className="market-directory__grid" aria-label={t('marketplace.listLabel')}>
          {featuredMarkets.map((market) => (
            <Card className="market-directory__card" key={market.osmId}>
              <div className="market-directory__card-heading">
                <p className="market-directory__region">
                  {t(`marketplace.regions.${market.region}`)}
                </p>
                <h2>{market.name}</h2>
                <p className="market-directory__town">{market.town}</p>
              </div>
              <p className="market-directory__area">
                <span>{t('marketplace.locationLabel')}</span>
                {market.area}
              </p>
              <a
                className="market-directory__map-link"
                href={`https://www.openstreetmap.org/${market.osmType}/${market.osmId}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t('marketplace.viewMap')}: ${market.name}, ${market.town}`}
              >
                {t('marketplace.viewMap')}
                <span aria-hidden="true">↗</span>
              </a>
            </Card>
          ))}
        </section>
        <p className="market-directory__attribution">
          {t('marketplace.sourceLabel')}{' '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors
          </a>
        </p>
      </main>
    </PublicLayout>
  )
}