import Badge from '../../components/ui/Badge.jsx'
import Card from '../../components/ui/Card.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import PublicLayout from '../../components/layout/PublicLayout.jsx'
import { useLanguage } from '../../components/layout/LanguageProvider.jsx'
import './CropCalendar.css'

const FAO_COUNTRY_BRIEF = 'https://www.fao.org/giews/countrybrief/country.jsp?code=CMR'
const FEWS_OUTLOOK = 'https://fews.net/west-africa/cameroon/food-security-outlook/october-2026'

/**
 * Presents sourced Cameroon crop-calendar guidance and dated 2026 observations.
 * @returns {import('react').ReactElement}
 */
export default function CropCalendar() {
  const { t } = useLanguage()

  return (
    <PublicLayout>
      <main className="crop-calendar page-container">
        <PageHeader
          title={t('cropCalendar.title')}
          description={t('cropCalendar.intro')}
        />

        <p className="crop-calendar__as-of">{t('cropCalendar.asOf')}</p>

        <section className="crop-calendar__section" aria-labelledby="crop-calendar-zones">
          <h2 className="crop-calendar__section-title" id="crop-calendar-zones">
            {t('cropCalendar.zonesTitle')}
          </h2>
          <div className="crop-calendar__zone-grid">
            <Card className="crop-calendar__zone">
              <div className="crop-calendar__zone-heading">
                <h3>{t('cropCalendar.centralTitle')}</h3>
                <Badge>{t('cropCalendar.centralTag')}</Badge>
              </div>
              <p>{t('cropCalendar.centralContext')}</p>
              <dl className="crop-calendar__dates">
                <div>
                  <dt>{t('cropCalendar.sowingLabel')}</dt>
                  <dd>{t('cropCalendar.centralSowing')}</dd>
                </div>
                <div>
                  <dt>{t('cropCalendar.harvestLabel')}</dt>
                  <dd>{t('cropCalendar.centralHarvest')}</dd>
                </div>
              </dl>
            </Card>

            <Card className="crop-calendar__zone">
              <div className="crop-calendar__zone-heading">
                <h3>{t('cropCalendar.northTitle')}</h3>
                <Badge>{t('cropCalendar.northTag')}</Badge>
              </div>
              <p>{t('cropCalendar.northContext')}</p>
              <dl className="crop-calendar__dates">
                <div>
                  <dt>{t('cropCalendar.sowingLabel')}</dt>
                  <dd>{t('cropCalendar.northSowing')}</dd>
                </div>
                <div>
                  <dt>{t('cropCalendar.harvestLabel')}</dt>
                  <dd>{t('cropCalendar.northHarvest')}</dd>
                </div>
              </dl>
            </Card>
          </div>
        </section>

        <section className="crop-calendar__section" aria-labelledby="crop-calendar-update">
          <h2 className="crop-calendar__section-title" id="crop-calendar-update">
            {t('cropCalendar.updateTitle')}
          </h2>
          <Card className="crop-calendar__update">
            <p>{t('cropCalendar.updateSummary')}</p>
            <ul>
              <li>{t('cropCalendar.updateRainfall')}</li>
              <li>{t('cropCalendar.updatePlanting')}</li>
              <li>{t('cropCalendar.updateHarvest')}</li>
            </ul>
          </Card>
        </section>

        <section className="crop-calendar__section" aria-labelledby="crop-calendar-use">
          <h2 className="crop-calendar__section-title" id="crop-calendar-use">
            {t('cropCalendar.useTitle')}
          </h2>
          <Card className="crop-calendar__use">
            <p>{t('cropCalendar.useIntro')}</p>
            <ul>
              <li>{t('cropCalendar.useLocalRain')}</li>
              <li>{t('cropCalendar.useRegionalDates')}</li>
              <li>{t('cropCalendar.useAdvice')}</li>
            </ul>
            <p className="crop-calendar__disclaimer">{t('cropCalendar.limitations')}</p>
          </Card>
        </section>

        <section className="crop-calendar__section" aria-labelledby="crop-calendar-sources">
          <h2 className="crop-calendar__section-title" id="crop-calendar-sources">
            {t('cropCalendar.sourcesTitle')}
          </h2>
          <ul className="crop-calendar__sources">
            <li>
              <a href={FAO_COUNTRY_BRIEF} target="_blank" rel="noreferrer">
                {t('cropCalendar.faoSource')}
              </a>
              <p>{t('cropCalendar.faoSourceDetail')}</p>
            </li>
            <li>
              <a href={FEWS_OUTLOOK} target="_blank" rel="noreferrer">
                {t('cropCalendar.fewsSource')}
              </a>
              <p>{t('cropCalendar.fewsSourceDetail')}</p>
            </li>
          </ul>
        </section>
      </main>
    </PublicLayout>
  )
}
