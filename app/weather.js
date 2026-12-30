// Weather of the street: 'snow' all December, 'rain' when it rains in Rennes, otherwise 'clear'.
// The month and the previews are read in nuxt.config.ts, before the first paint.
// No three.js here: the forecast is read while the 3D script loads.
export async function getWeather() {
  const { dataset } = document.documentElement
  dataset.weather ??= await readForecast()
  return dataset.weather
}

async function readForecast() {
  try {
    // Forecast from MET Norway, through our own server: see Caddyfile.site
    const response = await fetch('/meteo.json', { signal: AbortSignal.timeout(1000) })
    const { properties } = await response.json()
    const now = Date.now()
    const hour = properties.timeseries.findLast(({ time }) => Date.parse(time) <= now) ?? properties.timeseries[0]
    return hour.data.next_1_hours.details.precipitation_amount >= 0.2 ? 'rain' : 'clear'
  } catch {
    return 'clear' // the street does not depend on the forecast
  }
}
