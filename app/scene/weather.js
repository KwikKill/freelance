import * as THREE from 'three'

// How each weather changes the light of the day
export const LIGHT = {
  clear: { sky: '#ffffff', tint: 0, sun: 1, windows: 0 },
  snow: { sky: '#c3d3de', tint: 0.7, sun: 0.7, windows: 0.5 },
  rain: { sky: '#93a5b1', tint: 0.8, sun: 0.4, windows: 0.6 },
}

// Snowflakes or raindrops. The same block is repeated around the camera, so it never runs out.
const [WIDTH, HEIGHT] = [40, 18]
export function createPrecipitation(scene, weather) {
  if (weather === 'clear') return () => {}
  const snow = weather === 'snow'
  const positions = []
  for (let i = 0; i < (snow ? 420 : 260); i++) {
    const [x, y, z] = [Math.random() * WIDTH, Math.random() * HEIGHT, -4 + Math.random() * 18]
    for (const column of [-1, 0, 1]) {
      for (const row of [0, 1]) {
        const [px, py] = [x + column * WIDTH, y + row * HEIGHT]
        positions.push(px, py, z)
        if (!snow) positions.push(px - 0.09, py - 0.62, z)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  const fall = snow
    ? new THREE.Points(geometry, new THREE.PointsMaterial({ color: '#ffffff', size: 0.17, map: flake(), transparent: true, alphaTest: 0.4 }))
    : new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: '#e3eef5', transparent: true, opacity: 0.6 }))
  fall.frustumCulled = false
  scene.add(fall)
  const speed = snow ? 1.3 : 17
  return (x, time) => {
    fall.position.x = Math.floor(x / WIDTH) * WIDTH + (snow ? Math.sin(time * 0.6) * 0.5 : 0)
    fall.position.y = -((time * speed) % HEIGHT)
  }
}

function flake() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 32
  const context = canvas.getContext('2d')
  context.fillStyle = '#fff'
  context.arc(16, 16, 14, 0, Math.PI * 2)
  context.fill()
  return new THREE.CanvasTexture(canvas)
}
