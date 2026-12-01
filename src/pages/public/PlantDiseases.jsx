import Badge from '../../components/ui/Badge.jsx'
import Card from '../../components/ui/Card.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import { useLanguage } from '../../components/layout/LanguageProvider.jsx'
import PublicLayout from '../../components/layout/PublicLayout.jsx'
import './PlantDiseases.css'

/**
 * Presents general crop-disease warning signs and safer first steps.
 * @returns {import('react').ReactElement}
 */
export default function PlantDiseases() {
  const { t } = useLanguage()

  return (
    <PublicLayout>
      <main className="plant-diseases page-container">
        <PageHeader
          title={t('plantDiseases.title')}
          description={t('plantDiseases.description')}
        />

        <Card className="plant-diseases__notice">
          <div className="plant-diseases__notice-heading">
            <Badge tone="warning">{t('plantDiseases.noticeBadge')}</Badge>
            <h2>{t('plantDiseases.noticeTitle')}</h2>
          </div>
          <p>{t('plantDiseases.notice')}</p>
        </Card>

        <section aria-labelledby="disease-examples-title">
          <div className="plant-diseases__section-heading">
            <h2 id="disease-examples-title">{t('plantDiseases.examplesTitle')}</h2>
            <p>{t('plantDiseases.examplesIntro')}</p>
          </div>

          <div className="plant-diseases__grid">
            <Card className="plant-diseases__card">
              <p className="plant-diseases__crop">{t('plantDiseases.cassavaCrop')}</p>
              <h3>{t('plantDiseases.cassavaTitle')}</h3>
              <dl>
                <div>
                  <dt>{t('plantDiseases.symptomsLabel')}</dt>
                  <dd>{t('plantDiseases.cassavaSymptoms')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.spreadLabel')}</dt>
                  <dd>{t('plantDiseases.cassavaSpread')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.firstStepsLabel')}</dt>
                  <dd>{t('plantDiseases.cassavaSteps')}</dd>
                </div>
              </dl>
            </Card>

            <Card className="plant-diseases__card">
              <p className="plant-diseases__crop">{t('plantDiseases.maizeCrop')}</p>
              <h3>{t('plantDiseases.maizeTitle')}</h3>
              <dl>
                <div>
                  <dt>{t('plantDiseases.symptomsLabel')}</dt>
                  <dd>{t('plantDiseases.maizeSymptoms')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.spreadLabel')}</dt>
                  <dd>{t('plantDiseases.maizeSpread')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.firstStepsLabel')}</dt>
                  <dd>{t('plantDiseases.maizeSteps')}</dd>
                </div>
              </dl>
            </Card>

            <Card className="plant-diseases__card">
              <p className="plant-diseases__crop">{t('plantDiseases.cocoaCrop')}</p>
              <h3>{t('plantDiseases.cocoaTitle')}</h3>
              <dl>
                <div>
                  <dt>{t('plantDiseases.symptomsLabel')}</dt>
                  <dd>{t('plantDiseases.cocoaSymptoms')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.spreadLabel')}</dt>
                  <dd>{t('plantDiseases.cocoaSpread')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.firstStepsLabel')}</dt>
                  <dd>{t('plantDiseases.cocoaSteps')}</dd>
                </div>
              </dl>
            </Card>

            <Card className="plant-diseases__card">
              <p className="plant-diseases__crop">{t('plantDiseases.bananaCrop')}</p>
              <h3>{t('plantDiseases.bananaTitle')}</h3>
              <dl>
                <div>
                  <dt>{t('plantDiseases.symptomsLabel')}</dt>
                  <dd>{t('plantDiseases.bananaSymptoms')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.spreadLabel')}</dt>
                  <dd>{t('plantDiseases.bananaSpread')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.firstStepsLabel')}</dt>
                  <dd>{t('plantDiseases.bananaSteps')}</dd>
                </div>
              </dl>
            </Card>

            <Card className="plant-diseases__card">
              <p className="plant-diseases__crop">{t('plantDiseases.tomatoCrop')}</p>
              <h3>{t('plantDiseases.tomatoTitle')}</h3>
              <dl>
                <div>
                  <dt>{t('plantDiseases.symptomsLabel')}</dt>
                  <dd>{t('plantDiseases.tomatoSymptoms')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.spreadLabel')}</dt>
                  <dd>{t('plantDiseases.tomatoSpread')}</dd>
                </div>
                <div>
                  <dt>{t('plantDiseases.firstStepsLabel')}</dt>
                  <dd>{t('plantDiseases.tomatoSteps')}</dd>
                </div>
              </dl>
            </Card>
          </div>
        </section>

        <section className="plant-diseases__response" aria-labelledby="disease-response-title">
          <h2 id="disease-response-title">{t('plantDiseases.responseTitle')}</h2>
          <ul>
            <li>{t('plantDiseases.responsePhoto')}</li>
            <li>{t('plantDiseases.responseLimitSpread')}</li>
            <li>{t('plantDiseases.responseAsk')}</li>
          </ul>
        </section>

        <section className="plant-diseases__sources" aria-labelledby="disease-sources-title">
          <div>
            <h2 id="disease-sources-title">{t('plantDiseases.sourcesTitle')}</h2>
            <p>{t('plantDiseases.sourcesIntro')}</p>
          </div>
          <ul>
            <li>
              <a href="https://plantvillage.psu.edu/topics/banana/infos" target="_blank" rel="noreferrer">
                {t('plantDiseases.sourceBanana')}
              </a>
            </li>
            <li>
              <a href="https://plantvillage.psu.edu/topics/tomato/infos" target="_blank" rel="noreferrer">
                {t('plantDiseases.sourceTomato')}
              </a>
            </li>
            <li>
              <a href="https://www.iita.org/crops/cassava/" target="_blank" rel="noreferrer">
                {t('plantDiseases.sourceCassava')}
              </a>
            </li>
            <li>
              <a href="https://www.cabi.org/isc/" target="_blank" rel="noreferrer">
                {t('plantDiseases.sourceCabi')}
              </a>
            </li>
          </ul>
        </section>
      </main>
    </PublicLayout>
  )
}
