import Card from '../../components/ui/Card.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import { useLanguage } from '../../components/layout/LanguageProvider.jsx'
import PublicLayout from '../../components/layout/PublicLayout.jsx'
import { fertilizerSuppliers, shopSearchLocations } from '../../services/data/agroShops.js'
import './AgroShops.css'

/**
 * Helps farmers search for input suppliers without presenting unverified shops as vetted.
 * @returns {import('react').ReactElement}
 */
export default function AgroShops() {
  const { t } = useLanguage()

  return (
    <PublicLayout>
      <main className="agro-shops page-container">
        <PageHeader
          title={t('shopDirectory.title')}
          description={t('shopDirectory.description')}
        />
        <p className="agro-shops__notice">{t('shopDirectory.notice')}</p>

        <section className="agro-shops__recommendations" aria-labelledby="supplier-leads-title">
          <div className="agro-shops__section-heading">
            <h2 id="supplier-leads-title">{t('shopDirectory.supplierLeadsTitle')}</h2>
            <p>{t('shopDirectory.supplierLeadsIntro')}</p>
          </div>
          <div className="agro-shops__supplier-grid">
            {fertilizerSuppliers.map((supplier) => (
              <Card className="agro-shops__supplier-card" key={supplier.name}>
                <p className="agro-shops__region">
                  {t(`marketplace.regions.${supplier.region}`)} · {supplier.town}
                </p>
                <h3>{supplier.name}</h3>
                {supplier.address && (
                  <p className="agro-shops__address">{supplier.address}</p>
                )}
                <p className="agro-shops__verification">
                  {t('shopDirectory.mapListedSupplier')}
                </p>
                <div className="agro-shops__supplier-actions">
                  {supplier.phone && (
                    <a href={`tel:+237${supplier.phone.replace(/\D/g, '')}`}>
                      {t('shopDirectory.callSupplier')} · {supplier.phone}
                    </a>
                  )}
                  <a href={supplier.mapUrl} target="_blank" rel="noreferrer">
                    {t('shopDirectory.viewListing')}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="agro-shops__grid" aria-label={t('shopDirectory.locationsLabel')}>
          {shopSearchLocations.map((location) => {
            const query = `${t('shopDirectory.searchQuery')} ${location.town} Cameroon`
            const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

            return (
              <Card className="agro-shops__card" key={location.region}>
                <p className="agro-shops__region">
                  {t(`marketplace.regions.${location.region}`)}
                </p>
                <h2>{location.town}</h2>
                <a
                  className="agro-shops__search-link"
                  href={searchUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t('shopDirectory.searchMap')}: ${location.town}`}
                >
                  {t('shopDirectory.searchMap')}
                  <span aria-hidden="true">↗</span>
                </a>
              </Card>
            )
          })}
        </section>

        <section className="agro-shops__checklist" aria-labelledby="shop-checklist-title">
          <div>
            <h2 id="shop-checklist-title">{t('shopDirectory.checklistTitle')}</h2>
            <p>{t('shopDirectory.checklistIntro')}</p>
          </div>
          <ul>
            <li>{t('shopDirectory.checkSeal')}</li>
            <li>{t('shopDirectory.checkLabel')}</li>
            <li>{t('shopDirectory.checkAdvice')}</li>
            <li>{t('shopDirectory.checkPrice')}</li>
          </ul>
        </section>
        <nav className="agro-shops__related" aria-label={t('shopDirectory.relatedLabel')}>
          <a href="/fertilizer-guide">{t('shopDirectory.fertilizerLink')}</a>
          <a href="/prices">{t('shopDirectory.pricesLink')}</a>
        </nav>
      </main>
    </PublicLayout>
  )
}
