// "Noir et or": colours of everything but the buildings.
const GROUND = {
  grass: '#8fb573',
  pavement: '#e6cfae',
  road: '#4b4560',
  kerb: '#fff6e3',
  skyline: '#b5d8cf',
  skylineShade: '#9ac6c0',
  leaves: '#5f9a5c',
}

const WEATHER_GROUND = {
  snow: { grass: '#f6f9fb', pavement: '#eef2f5', leaves: '#e9f0ee', skylineShade: '#dfeaed' },
  rain: { pavement: '#b7a88f', road: '#3b3a4b' },
}
export const groundFor = (weather) => ({ ...GROUND, ...WEATHER_GROUND[weather] })

// One entry per stop, from morning to night.
// sky, ambient light, sun, lit windows, sun position
export const HOURS = [
  { sky: '#8fd3d1', ambient: 0.78, sun: 0.85, windows: 0, sunX: -14 },
  { sky: '#9ad8d4', ambient: 0.8, sun: 0.92, windows: 0, sunX: -11 },
  { sky: '#a5dcd6', ambient: 0.8, sun: 0.95, windows: 0, sunX: -7 },
  { sky: '#a5dcd6', ambient: 0.82, sun: 1, windows: 0, sunX: -2 },
  { sky: '#ccdbbd', ambient: 0.8, sun: 1, windows: 0, sunX: 4 },
  { sky: '#f3d9a4', ambient: 0.78, sun: 0.92, windows: 0.05, sunX: 9 },
  { sky: '#f3be8e', ambient: 0.72, sun: 0.88, windows: 0.2, sunX: 14 },
  { sky: '#f3b083', ambient: 0.68, sun: 0.8, windows: 0.45, sunX: 15.5 },
  { sky: '#f2a278', ambient: 0.62, sun: 0.72, windows: 0.7, sunX: 17 },
  { sky: '#2a2c5c', ambient: 0.42, sun: 0.24, windows: 1.25, sunX: 18 },
]
