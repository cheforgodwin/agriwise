/**
 * Selected WFP/HDX retail observations. All prices are XAF per kilogram
 * and dated 15 September 2026; previousPrice is the 15 August 2026 value.
 * @type {Array<{
 *   market: string,
 *   region: string,
 *   product: 'whiteMaize' | 'freshCassava' | 'redBeans' | 'tomatoes',
 *   price: number,
 *   previousPrice: number | null
 * }>}
 */
export const foodPriceObservations = [
  { market: 'Yaoundé-Mfoundi', region: 'centre', product: 'whiteMaize', price: 214, previousPrice: null },
  { market: 'Douala-Marché Central', region: 'littoral', product: 'freshCassava', price: 215, previousPrice: 209 },
  { market: 'Ngaoundéré', region: 'adamawa', product: 'whiteMaize', price: 145, previousPrice: 148 },
  { market: 'Garoua', region: 'north', product: 'whiteMaize', price: 150, previousPrice: 175 },
  { market: 'Maroua', region: 'farNorth', product: 'whiteMaize', price: 200, previousPrice: 250 },
  { market: 'Bamenda', region: 'northwest', product: 'whiteMaize', price: 197, previousPrice: 198 },
  { market: 'Buea', region: 'southwest', product: 'whiteMaize', price: 317, previousPrice: 297 },
  { market: 'Garoua', region: 'north', product: 'tomatoes', price: 444, previousPrice: 500 },
  { market: 'Ngaoundéré', region: 'adamawa', product: 'tomatoes', price: 487, previousPrice: 464 },
  { market: 'Buea', region: 'southwest', product: 'redBeans', price: 675, previousPrice: 635 },
  { market: 'Maroua', region: 'farNorth', product: 'redBeans', price: 1000, previousPrice: 700 },
  { market: 'Buea', region: 'southwest', product: 'freshCassava', price: 179, previousPrice: 177 },
  { market: 'Garoua', region: 'north', product: 'freshCassava', price: 450, previousPrice: 400 },
]

export const foodPriceObservationDate = '2026-09-15'
export const foodPriceComparisonDate = '2026-08-15'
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
