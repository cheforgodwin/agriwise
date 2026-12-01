/**
 * Selected WFP/HDX retail observations. Prices are XAF per kilogram.
 * Each row includes its observation date and the previous available record
 * for that commodity and market; the previous record may be older than a month.
 * @type {Array<{
 *   market: string,
 *   region: string,
 *   product: 'whiteMaize' | 'freshCassava' | 'redBeans' | 'tomatoes' | 'bananas' | 'plantains' | 'mangoes' | 'driedPeppers',
 *   price: number,
 *   observationDate: string,
 *   previousPrice: number | null,
 *   previousDate: string | null
 * }>}
 */
export const foodPriceObservations = [
  { market: 'Yaoundé-Mfoundi', region: 'centre', product: 'whiteMaize', price: 214, observationDate: '2026-09-15', previousPrice: null, previousDate: null },
  { market: 'Ngaoundéré', region: 'adamawa', product: 'whiteMaize', price: 145, observationDate: '2026-09-15', previousPrice: 148, previousDate: '2026-08-15' },
  { market: 'Garoua', region: 'north', product: 'whiteMaize', price: 150, observationDate: '2026-09-15', previousPrice: 175, previousDate: '2026-08-15' },
  { market: 'Maroua', region: 'farNorth', product: 'whiteMaize', price: 200, observationDate: '2026-09-15', previousPrice: 250, previousDate: '2026-08-15' },
  { market: 'Bamenda', region: 'northwest', product: 'whiteMaize', price: 197, observationDate: '2026-09-15', previousPrice: 198, previousDate: '2026-08-15' },
  { market: 'Buea', region: 'southwest', product: 'whiteMaize', price: 317, observationDate: '2026-09-15', previousPrice: 297, previousDate: '2026-08-15' },
  { market: 'Douala-Marché Central', region: 'littoral', product: 'freshCassava', price: 215, observationDate: '2026-09-15', previousPrice: 209, previousDate: '2026-08-15' },
  { market: 'Buea', region: 'southwest', product: 'freshCassava', price: 179, observationDate: '2026-09-15', previousPrice: 177, previousDate: '2026-08-15' },
  { market: 'Garoua', region: 'north', product: 'freshCassava', price: 450, observationDate: '2026-09-15', previousPrice: 400, previousDate: '2026-08-15' },
  { market: 'Garoua', region: 'north', product: 'tomatoes', price: 444, observationDate: '2026-09-15', previousPrice: 500, previousDate: '2026-08-15' },
  { market: 'Ngaoundéré', region: 'adamawa', product: 'tomatoes', price: 487, observationDate: '2026-09-15', previousPrice: 464, previousDate: '2026-08-15' },
  { market: 'Buea', region: 'southwest', product: 'redBeans', price: 675, observationDate: '2026-09-15', previousPrice: 635, previousDate: '2026-08-15' },
  { market: 'Maroua', region: 'farNorth', product: 'redBeans', price: 1000, observationDate: '2026-09-15', previousPrice: 700, previousDate: '2026-08-15' },
  { market: 'Tibati', region: 'adamawa', product: 'plantains', price: 318, observationDate: '2026-09-15', previousPrice: 318, previousDate: '2026-08-15' },
  { market: 'Banyo', region: 'adamawa', product: 'plantains', price: 385, observationDate: '2026-09-15', previousPrice: 385, previousDate: '2026-08-15' },
  { market: 'Mayo Darlé', region: 'adamawa', product: 'plantains', price: 800, observationDate: '2026-09-15', previousPrice: 880, previousDate: '2026-08-15' },
  { market: 'Ngaoundéré', region: 'adamawa', product: 'plantains', price: 355, observationDate: '2026-09-15', previousPrice: 355, previousDate: '2026-08-15' },
  { market: 'Yaoundé-Mfoundi', region: 'centre', product: 'plantains', price: 338, observationDate: '2026-09-15', previousPrice: 309, previousDate: '2026-07-15' },
  { market: 'Maroua', region: 'farNorth', product: 'plantains', price: 1000, observationDate: '2026-09-15', previousPrice: 700, previousDate: '2026-08-15' },
  { market: 'Garoua', region: 'north', product: 'plantains', price: 1206, observationDate: '2026-09-15', previousPrice: 1114.8, previousDate: '2026-08-15' },
  { market: 'Tibati', region: 'adamawa', product: 'bananas', price: 313, observationDate: '2026-09-15', previousPrice: 313, previousDate: '2026-08-15' },
  { market: 'Banyo', region: 'adamawa', product: 'bananas', price: 167, observationDate: '2026-09-15', previousPrice: 167, previousDate: '2026-08-15' },
  { market: 'Mayo Darlé', region: 'adamawa', product: 'bananas', price: 174, observationDate: '2026-09-15', previousPrice: 174, previousDate: '2026-08-15' },
  { market: 'Ngaoundéré', region: 'adamawa', product: 'bananas', price: 311, observationDate: '2026-09-15', previousPrice: 311, previousDate: '2026-08-15' },
  { market: 'Yaoundé-Mfoundi', region: 'centre', product: 'bananas', price: 180, observationDate: '2026-09-15', previousPrice: 197, previousDate: '2026-07-15' },
  { market: 'Douala-Marché Central', region: 'littoral', product: 'bananas', price: 205, observationDate: '2026-09-15', previousPrice: 203, previousDate: '2026-08-15' },
  { market: 'Garoua', region: 'north', product: 'bananas', price: 578, observationDate: '2026-09-15', previousPrice: 548.15, previousDate: '2026-08-15' },
  { market: 'Mora', region: 'farNorth', product: 'mangoes', price: 700, observationDate: '2026-06-15', previousPrice: 700, previousDate: '2026-05-15' },
  { market: 'Salak', region: 'farNorth', product: 'driedPeppers', price: 1833.3, observationDate: '2025-12-15', previousPrice: 1733.3, previousDate: '2025-11-15' },
  { market: 'Fotokol', region: 'farNorth', product: 'driedPeppers', price: 2105, observationDate: '2025-12-15', previousPrice: 2105, previousDate: '2025-11-15' },
  { market: 'Kousseri', region: 'farNorth', product: 'driedPeppers', price: 2083, observationDate: '2025-12-15', previousPrice: 2500, previousDate: '2024-01-15' },
  { market: 'Gobo', region: 'farNorth', product: 'driedPeppers', price: 2026, observationDate: '2025-12-15', previousPrice: 3362, previousDate: '2024-09-15' },
  { market: 'Doukoula', region: 'farNorth', product: 'driedPeppers', price: 1875, observationDate: '2025-12-15', previousPrice: 1875, previousDate: '2025-11-15' },
  { market: 'Koza', region: 'farNorth', product: 'driedPeppers', price: 1071, observationDate: '2025-12-15', previousPrice: 1071, previousDate: '2024-02-15' },
  { market: 'Mokolo', region: 'farNorth', product: 'driedPeppers', price: 2632, observationDate: '2025-12-15', previousPrice: 3158, previousDate: '2024-08-15' },
]

export const foodPriceObservationDate = '2026-09-15'
export const foodPriceDatasetUpdatedDate = '2026-11-29'

/**
 * Monthly white-maize retail prices in XAF/kg from the same WFP/HDX extract.
 * Values are ordered April through September 2026.
 * @type {Array<{market: string, region: string, values: number[]}>}
 */
export const whiteMaizePriceTrends = [
  { market: 'Bamenda', region: 'northwest', values: [222, 222, 222, 222, 198, 197] },
  { market: 'Buea', region: 'southwest', values: [317, 283, 244, 280, 297, 317] },
  { market: 'Garoua', region: 'north', values: [150, 169, 206, 225, 175, 150] },
  { market: 'Maroua', region: 'farNorth', values: [200, 196, 136, 170.46, 250, 200] },
  { market: 'Ngaoundéré', region: 'adamawa', values: [116.55, 105, 157, 142, 148, 145] },
]
