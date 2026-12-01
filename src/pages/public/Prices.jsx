import Badge from '../../components/ui/Badge.jsx'
import Card from '../../components/ui/Card.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import { useLanguage } from '../../components/layout/LanguageProvider.jsx'
import PublicLayout from '../../components/layout/PublicLayout.jsx'
import {
  foodPriceDatasetUpdatedDate,
  foodPriceObservationDate,
  foodPriceObservations,
  whiteMaizePriceTrends,
} from '../../services/data/foodPrices.js'
import './Prices.css'

/**
 * Formats a date-only value for the selected application language.
 * @param {string} value
 * @param {string} locale
 * @returns {string}
 */
function formatDate(value, locale) {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
    year: 'numeric',
  }).format(new Date(`${value}T00:00:00Z`))
}

/**
 * Summarizes the observed low and high price for each listed product.
 * @returns {Array<{
 *   product: string,
 *   marketCount: number,
 *   low: {market: string, price: number},
 *   high: {market: string, price: number}
 * }>}
 */
function getPriceHighlights() {
  return [
    'whiteMaize',
    'freshCassava',
    'redBeans',
    'tomatoes',
    'bananas',
    'plantains',
    'mangoes',
    'driedPeppers',
  ].map((product) => {
    const observations = foodPriceObservations.filter((item) => item.product === product)
    const low = observations.reduce((lowest, item) => item.price < lowest.price ? item : lowest)
    const high = observations.reduce((highest, item) => item.price > highest.price ? item : highest)
    const latestObservationDate = observations.reduce(
      (latest, item) => item.observationDate > latest ? item.observationDate : latest,
      observations[0].observationDate,
    )

    return { product, marketCount: observations.length, latestObservationDate, low, high }
  })
}

/**
 * Shows dated retail food-price observations from the WFP/HDX dataset.
 * @returns {import('react').ReactElement}
 */
export default function Prices() {
  const { language, t } = useLanguage()
  const locale = language === 'fr' ? 'fr-CM' : 'en-CM'
  const numberFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const percentFormat = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    signDisplay: 'always',
    style: 'percent',
  })
  const priceHighlights = getPriceHighlights()
  const chartTicks = [100, 150, 200, 250, 300, 350]
  const chartMonths = ['april', 'may', 'june', 'july', 'august', 'september']

  return (
    <PublicLayout>
      <main className="food-prices page-container">
        <PageHeader
          title={t('prices.title')}
          description={t('prices.description')}
        />
        <Card className="food-prices__freshness">
          <div>
            <h2>{t('prices.freshnessTitle')}</h2>
            <p>
              {t('prices.freshnessText')}{' '}
              <strong>{formatDate(foodPriceObservationDate, locale)}</strong>
            </p>
            <p>
              {t('prices.datasetUpdated')}{' '}
              <strong>{formatDate(foodPriceDatasetUpdatedDate, locale)}</strong>
            </p>
          </div>
          <Badge tone="warning">{t('prices.reportedStatus')}</Badge>
        </Card>

        <p className="food-prices__comparison-note">{t('prices.comparisonNote')}</p>

        <section className="food-prices__highlights" aria-labelledby="price-highlights-title">
          <div className="food-prices__highlights-heading">
            <h2 id="price-highlights-title">{t('prices.highlightsTitle')}</h2>
            <p>{t('prices.highlightsDescription')}</p>
          </div>
          <div className="food-prices__highlights-grid">
            {priceHighlights.map((highlight) => (
              <Card className="food-prices__highlight-card" key={highlight.product}>
                <h3>{t(`prices.products.${highlight.product}`)}</h3>
                <p className="food-prices__market-count">
                  {highlight.marketCount} {t('prices.marketsCovered')} ·{' '}
                  {formatDate(highlight.latestObservationDate, locale)}
                </p>
                <dl>
                  <div>
                    <dt>{t('prices.lowPrice')}</dt>
                    <dd>
                      {numberFormat.format(highlight.low.price)} {t('prices.xafPerKg')}
                    </dd>
                    <span>{highlight.low.market}</span>
                  </div>
                  <div>
                    <dt>{t('prices.highPrice')}</dt>
                    <dd>
                      {numberFormat.format(highlight.high.price)} {t('prices.xafPerKg')}
                    </dd>
                    <span>{highlight.high.market}</span>
                  </div>
                </dl>
              </Card>
            ))}
          </div>
        </section>

        <Card className="food-prices__trend-card">
          <div className="food-prices__trend-heading">
            <h2>{t('prices.trendTitle')}</h2>
            <p>{t('prices.trendDescription')}</p>
          </div>
          <svg
            className="food-prices__chart"
            viewBox="0 0 420 260"
            role="img"
            aria-labelledby="food-price-chart-title food-price-chart-description"
          >
            <title id="food-price-chart-title">{t('prices.trendTitle')}</title>
            <desc id="food-price-chart-description">{t('prices.trendDescription')}</desc>
            {chartTicks.map((tick) => {
              const y = 210 - ((tick - 100) / 250) * 180
              return (
                <g className="food-prices__chart-grid" key={tick}>
                  <line x1="44" x2="390" y1={y} y2={y} />
                  <text x="36" y={y + 4} textAnchor="end">{tick}</text>
                </g>
              )
            })}
            {chartMonths.map((month, index) => (
              <text
                className="food-prices__chart-month"
                key={month}
                x={54 + index * 64}
                y="238"
                textAnchor="middle"
              >
                {t(`prices.months.${month}`)}
              </text>
            ))}
            {whiteMaizePriceTrends.map((series, seriesIndex) => (
              <g className={`food-prices__series food-prices__series--${seriesIndex}`} key={series.market}>
                <polyline
                  points={series.values.map((value, index) => (
                    `${54 + index * 64},${210 - ((value - 100) / 250) * 180}`
                  )).join(' ')}
                />
                {series.values.map((value, index) => (
                  <circle
                    key={`${series.market}-${index}`}
                    cx={54 + index * 64}
                    cy={210 - ((value - 100) / 250) * 180}
                    r="3.5"
                  />
                ))}
              </g>
            ))}
          </svg>
          <ul className="food-prices__legend">
            {whiteMaizePriceTrends.map((series, index) => (
              <li className={`food-prices__legend-item food-prices__legend-item--${index}`} key={series.market}>
                <span aria-hidden="true" />
                {series.market} · {t(`marketplace.regions.${series.region}`)}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="food-prices__table-card">
          <div className="food-prices__table-wrap" role="region" aria-label={t('prices.tableLabel')} tabIndex="0">
            <table className="food-prices__table">
              <thead>
                <tr>
                  <th scope="col">{t('prices.productColumn')}</th>
                  <th scope="col">{t('prices.marketColumn')}</th>
                  <th scope="col">{t('prices.regionColumn')}</th>
                  <th scope="col">{t('prices.priceColumn')}</th>
                  <th scope="col">{t('prices.changeAmountColumn')}</th>
                  <th scope="col">{t('prices.changeColumn')}</th>
                  <th scope="col">{t('prices.dateColumn')}</th>
                  <th scope="col">{t('prices.previousDateColumn')}</th>
                  <th scope="col">{t('prices.statusColumn')}</th>
                </tr>
              </thead>
              <tbody>
                {foodPriceObservations.map((observation, index) => {
                  const change = observation.previousPrice === null
                    ? null
                    : (observation.price - observation.previousPrice) / observation.previousPrice
                  const amountChange = observation.previousPrice === null
                    ? null
                    : observation.price - observation.previousPrice

                  return (
                    <tr key={`${observation.market}-${observation.product}-${index}`}>
                      <td>{t(`prices.products.${observation.product}`)}</td>
                      <td>{observation.market}</td>
                      <td>{t(`marketplace.regions.${observation.region}`)}</td>
                      <td className="food-prices__value">
                        {numberFormat.format(observation.price)} {t('prices.xafPerKg')}
                      </td>
                      <td className={amountChange === null ? '' : amountChange > 0 ? 'food-prices__change--up' : amountChange < 0 ? 'food-prices__change--down' : ''}>
                        {amountChange === null
                          ? t('prices.noComparison')
                          : `${amountChange > 0 ? '+' : ''}${numberFormat.format(amountChange)} ${t('prices.xafPerKg')}`}
                      </td>
                      <td className={change === null ? '' : change > 0 ? 'food-prices__change--up' : change < 0 ? 'food-prices__change--down' : ''}>
                        {change === null ? t('prices.noComparison') : percentFormat.format(change)}
                      </td>
                      <td>{formatDate(observation.observationDate, locale)}</td>
                      <td>
                        {observation.previousDate
                          ? formatDate(observation.previousDate, locale)
                          : t('prices.noComparison')}
                      </td>
                      <td><Badge tone="warning">{t('prices.reportedStatus')}</Badge></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <section className="food-prices__interpretation" aria-labelledby="price-interpretation-title">
          <h2 id="price-interpretation-title">{t('prices.howToReadTitle')}</h2>
          <ul>
            <li>{t('prices.howToReadUnit')}</li>
            <li>{t('prices.howToReadCompare')}</li>
            <li>{t('prices.howToReadFreshness')}</li>
          </ul>
        </section>

        <section className="food-prices__source">
          <div>
            <h2>{t('prices.sourceTitle')}</h2>
            <p>{t('prices.sourceNote')}</p>
          </div>
          <a
            href="https://data.humdata.org/dataset/wfp-food-prices-for-cameroon"
            target="_blank"
            rel="noreferrer"
          >
            {t('prices.sourceLink')}
            <span aria-hidden="true"> ↗</span>
          </a>
        </section>
      </main>
    </PublicLayout>
  )
}
