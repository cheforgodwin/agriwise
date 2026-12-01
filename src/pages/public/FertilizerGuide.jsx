import Badge from '../../components/ui/Badge.jsx'
import Card from '../../components/ui/Card.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import { useLanguage } from '../../components/layout/LanguageProvider.jsx'
import PublicLayout from '../../components/layout/PublicLayout.jsx'
import './FertilizerGuide.css'

/**
 * Presents general, evidence-based fertilizer selection and safety guidance.
 * @returns {import('react').ReactElement}
 */
export default function FertilizerGuide() {
  const { t } = useLanguage()

  return (
    <PublicLayout>
      <main className="fertilizer-guide page-container">
        <PageHeader
          title={t('fertilizerGuide.title')}
          description={t('fertilizerGuide.description')}
        />

        <section className="fertilizer-guide__section" aria-labelledby="fertilizer-why">
          <h2 id="fertilizer-why">{t('fertilizerGuide.whyTitle')}</h2>
          <div className="fertilizer-guide__grid fertilizer-guide__grid--three">
            <Card className="fertilizer-guide__card">
              <span className="fertilizer-guide__number">01</span>
              <h3>{t('fertilizerGuide.reasonNutrientsTitle')}</h3>
              <p>{t('fertilizerGuide.reasonNutrients')}</p>
            </Card>
            <Card className="fertilizer-guide__card">
              <span className="fertilizer-guide__number">02</span>
              <h3>{t('fertilizerGuide.reasonGrowthTitle')}</h3>
              <p>{t('fertilizerGuide.reasonGrowth')}</p>
            </Card>
            <Card className="fertilizer-guide__card">
              <span className="fertilizer-guide__number">03</span>
              <h3>{t('fertilizerGuide.reasonValueTitle')}</h3>
              <p>{t('fertilizerGuide.reasonValue')}</p>
            </Card>
          </div>
        </section>

        <section className="fertilizer-guide__section" aria-labelledby="fertilizer-choose">
          <h2 id="fertilizer-choose">{t('fertilizerGuide.chooseTitle')}</h2>
          <div className="fertilizer-guide__grid fertilizer-guide__grid--two">
            <Card className="fertilizer-guide__card">
              <h3>{t('fertilizerGuide.chooseSoilTitle')}</h3>
              <p>{t('fertilizerGuide.chooseSoil')}</p>
            </Card>
            <Card className="fertilizer-guide__card">
              <h3>{t('fertilizerGuide.chooseLabelTitle')}</h3>
              <p>{t('fertilizerGuide.chooseLabel')}</p>
            </Card>
            <Card className="fertilizer-guide__card">
              <h3>{t('fertilizerGuide.chooseTimingTitle')}</h3>
              <p>{t('fertilizerGuide.chooseTiming')}</p>
            </Card>
            <Card className="fertilizer-guide__card">
              <h3>{t('fertilizerGuide.chooseOrganicTitle')}</h3>
              <p>{t('fertilizerGuide.chooseOrganic')}</p>
            </Card>
          </div>
        </section>

        <section className="fertilizer-guide__callout" aria-labelledby="fertilizer-caution">
          <Badge tone="warning">{t('fertilizerGuide.cautionBadge')}</Badge>
          <h2 id="fertilizer-caution">{t('fertilizerGuide.cautionTitle')}</h2>
          <p>{t('fertilizerGuide.caution')}</p>
        </section>

        <section className="fertilizer-guide__section" aria-labelledby="fertilizer-safe">
          <h2 id="fertilizer-safe">{t('fertilizerGuide.safeTitle')}</h2>
          <ul className="fertilizer-guide__checklist">
            <li>{t('fertilizerGuide.safeStorage')}</li>
            <li>{t('fertilizerGuide.safeHandling')}</li>
            <li>{t('fertilizerGuide.safeWater')}</li>
          </ul>
        </section>

        <section className="fertilizer-guide__footer">
          <div>
            <h2>{t('fertilizerGuide.sourcesTitle')}</h2>
            <p>{t('fertilizerGuide.sourcesIntro')}</p>
            <ul className="fertilizer-guide__sources">
              <li>
                <a href="https://www.fao.org/4/a0443e/a0443e.pdf" target="_blank" rel="noreferrer">
                  {t('fertilizerGuide.faoSource')}
                </a>
              </li>
            </ul>
          </div>
          <aside className="fertilizer-guide__price-note">
            <h3>{t('fertilizerGuide.priceNoteTitle')}</h3>
            <p>{t('fertilizerGuide.priceNote')}</p>
            <a href="/agro-shops">{t('fertilizerGuide.findShop')}</a>
            <a href="/prices">{t('fertilizerGuide.viewFoodPrices')}</a>
          </aside>
        </section>
      </main>
    </PublicLayout>
  )
}
