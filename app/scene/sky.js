import * as THREE from 'three'

// Place on the screen at each stop, from 0 to 1, measured from the top left corner.
// The sun crosses the sky with the light of the day, then the moon comes up.
const SUN = [[0.4, 0.2], [0.49, 0.18], [0.54, 0.17], [0.5, 0.16], [0.62, 0.16], [0.71, 0.17], [0.9, 0.2], [0.92, 0.22], [0.94, 0.25], [1.1, 0.6]]
const MOON = [0.56, 0.19]
const DISTANCE = 90
const mix = (a, b, t) => a + (b - a) * t

function disc(draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  draw(canvas.getContext('2d'))
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  return new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, fog: false, depthWrite: false }))
}

export function createSky(scene, weather) {
  if (weather === 'rain') return () => {}
  const sun = disc((context) => {
    const glow = context.createRadialGradient(128, 128, 60, 128, 128, 128)
    glow.addColorStop(0, 'rgba(255, 236, 170, 0.6)')
    glow.addColorStop(1, 'rgba(255, 236, 170, 0)')
    context.fillStyle = glow
    context.fillRect(0, 0, 256, 256)
    context.fillStyle = '#ffdc4a'
    context.arc(128, 128, 68, 0, Math.PI * 2)
    context.fill()
  })
  const moon = disc((context) => {
    context.fillStyle = '#fff3cf'
    context.arc(128, 128, 68, 0, Math.PI * 2)
    context.fill()
    context.globalCompositeOperation = 'destination-out'
    context.beginPath()
    context.arc(98, 108, 60, 0, Math.PI * 2)
    context.fill()
  })
  sun.material.opacity = weather === 'snow' ? 0.55 : 1
  scene.add(sun, moon)

  const put = (sprite, camera, x, y, size) => {
    sprite.position.set(x * 2 - 1, 1 - y * 2, 0.5).unproject(camera).sub(camera.position).normalize()
    sprite.position.multiplyScalar(DISTANCE).add(camera.position)
    sprite.scale.setScalar(size)
  }
  // `camera` must already be in place for this frame.
  return (camera, position, night, mobile) => {
    const from = Math.min(SUN.length - 2, Math.floor(position))
    const t = position - from
    const [a, b] = [SUN[from], SUN[from + 1]]
    // On phones the building takes the whole width: the sun goes from one side to the other above it.
    const x = mobile ? 0.12 + 0.1 * position : mix(a[0], b[0], t)
    const y = mobile ? 0.14 : mix(a[1], b[1], t)
    camera.updateMatrixWorld()
    const size = mobile ? 7 : 12
    put(sun, camera, x, y, size)
    sun.visible = position < SUN.length - 1.02
    put(moon, camera, mobile ? 0.14 : MOON[0], MOON[1] + (1 - night) * 0.35 - (mobile ? 0.05 : 0), size)
    moon.material.opacity = night
  }
}
