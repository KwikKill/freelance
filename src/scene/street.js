import * as THREE from 'three'
import { buildStreet, STOPS } from './buildings'
import { createBuilder, TAU } from './builder'
import { HOURS } from './palette'
import { createSky } from './sky'
import { createPrecipitation, LIGHT } from './weather'

const MOBILE = 820 // same breakpoint as the panels
const TALL = [0, 1, 0, 1, 0, 0, 0, 0, 0, 0] // stops whose building has two floors: the camera steps back
const clamp = (x) => Math.max(0, Math.min(1, x))
const mix = (a, b, t) => a + (b - a) * t
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x))

// Each logo piece leaves its place, turns in its own way and comes back, one after the other.
const DIRECTIONS = [[0.3, 1], [-1, 0.3], [1, 0.1], [-0.3, -1]]
function animateLogo({ pieces }, time, distance) {
  pieces.forEach((piece, i) => {
    const elapsed = (((time - i * 0.55) % 9) + 9) % 9
    const progress = clamp(elapsed / 3.2)
    const turn = smooth(progress)
    const away = Math.sin(Math.PI * progress) * distance
    const [x, y] = piece.userData.home
    piece.position.set(x + DIRECTIONS[i][0] * away, y + DIRECTIONS[i][1] * away, away * 1.3)
    const tilt = Math.sin(Math.PI * progress) * 0.5
    const notches = turn < 1 ? ((Math.floor(turn * 4) + smooth(((turn * 4) % 1) * 1.6)) * TAU) / 4 : 0
    piece.rotation.set(i === 3 ? turn * TAU : tilt, i === 1 ? turn * TAU : 0, i === 0 ? -turn * TAU : i === 2 ? notches : 0)
  })
}

// Draws the street in `holder` and moves along it as the page scrolls through `sections`.
export async function createStreet(holder, sections, weather) {
  const light = LIGHT[weather]
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.debug.checkShaderErrors = import.meta.env.DEV // slow, and only useful while developing
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  const scene = new THREE.Scene()
  scene.background = new THREE.Color()
  scene.fog = new THREE.Fog('#ffffff', 34, 80)
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 300)
  const ambient = new THREE.HemisphereLight('#ffffff', '#dcd6c8', 1)
  const sun = new THREE.DirectionalLight('#ffffff', 1)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.0015
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -10, near: 1, far: 90 })
  scene.add(ambient, sun, sun.target)

  let frame = 0
  const requestDraw = () => { frame ||= requestAnimationFrame(draw) }

  const builder = createBuilder(scene, weather)
  const street = buildStreet(builder, scene, weather, requestDraw)
  const moveRain = createPrecipitation(scene, weather)
  const moveSky = createSky(scene, weather)
  const cloudy = new THREE.Color(light.sky)
  const skies = HOURS.map(({ sky }, i) => new THREE.Color(sky).lerp(cloudy, light.tint * (i === HOURS.length - 1 ? 0.2 : 1)))

  // Position in the street: 0 is the first stop, 1 the second. It rests a while on each stop.
  function scrollPosition() {
    const middle = innerHeight / 2
    const centers = sections.map((section) => {
      const { top, height } = section.getBoundingClientRect()
      return top + height / 2
    })
    if (middle <= centers[0]) return 0
    const next = centers.findIndex((center) => middle < center)
    if (next === -1) return centers.length - 1
    const ratio = (middle - centers[next - 1]) / (centers[next] - centers[next - 1])
    return next - 1 + smooth((ratio - 0.18) / 0.64)
  }

  let letterSent = false
  let posted = 0 // 0: the letter floats above the mailbox, 1: it is inside
  let position = scrollPosition()
  let lastTime = 0
  let size = ''

  function draw(milliseconds) {
    frame = 0
    const still = reducedMotion.matches
    const time = still ? 0 : milliseconds / 1000
    const delta = Math.min(0.05, time - lastTime) // seconds since the last frame
    lastTime = time
    const target = scrollPosition()
    position = still ? Math.round(target) : mix(position, target, 0.09)

    const from = Math.min(STOPS.length - 2, Math.floor(position))
    const t = position - from
    const [a, b] = [HOURS[from], HOURS[from + 1]]
    const x = mix(STOPS[from], STOPS[from + 1], t)

    // Time of day
    scene.background.copy(skies[from]).lerp(skies[from + 1], t)
    scene.fog.color.copy(scene.background)
    ambient.intensity = mix(a.ambient, b.ambient, t) * Math.PI
    sun.intensity = mix(a.sun, b.sun, t) * light.sun * Math.PI
    sun.position.set(x + mix(a.sunX, b.sunX, t), 20, 20)
    sun.target.position.set(x, 2, 0)
    const lit = Math.max(light.windows, mix(a.windows, b.windows, t))
    builder.glass.emissiveIntensity = lit * 0.9
    builder.shopWindow.emissiveIntensity = 0.12 + lit * 0.75
    builder.bulb.emissiveIntensity = lit * 1.3
    builder.halo.opacity = Math.min(1, lit) * 0.65
    builder.groundGlow.opacity = Math.min(1, lit) * 0.45
    const night = smooth(position - (STOPS.length - 2))
    street.lampLights.forEach((light) => { light.intensity = night * 17 })
    street.stars.material.opacity = weather === 'clear' ? night : 0

    // Camera: the building sits right of the panel, or above it on phones
    const width = holder.clientWidth || 1
    const height = holder.clientHeight || 1
    if (size !== `${width}x${height}`) {
      size = `${width}x${height}`
      renderer.setSize(width, height, false)
    }
    const mobile = width <= MOBILE
    const start = Math.max(0, 1 - position)
    const tall = mix(TALL[from], TALL[from + 1], t)
    const hop = Math.sin(Math.PI * t) * 3.2
    camera.aspect = width / height
    camera.position.set(x + (mobile ? 0 : 0.6), 5.6 + hop * 0.25, (mobile ? Math.max(27, 21 / camera.aspect) : 27) + hop + (mobile ? 3 : 6) * start + 7.5 * tall)
    camera.lookAt(x, 5 + 2 * start + (mobile ? 3.9 : 1.4) * tall, 0)
    camera.setViewOffset(width, height, mobile ? 0 : -width * 0.215, mobile ? height * 0.26 : 0, width, height)

    moveSky(camera, position, night, mobile)

    // Street life
    animateLogo(street.roofLogo, time, 9)
    animateLogo(street.squareLogo, still ? 0 : time + 2, 15) // whole at 0, in pieces at 2
    street.roofSign.rotation.y = Math.sin(time * 0.5) * 0.35
    street.squareLogo.group.rotation.y = Math.sin(time * 0.4) * 0.6
    street.gear.rotation.z = time * 0.5
    moveRain(x, time)
    street.rideAlong(x, time, delta, still)
    street.people.forEach((person, i) => {
      person.position.y = Math.abs(Math.sin(time * 2.4 + i * 1.7)) * 0.13
      person.rotation.y = Math.sin(time * 0.6 + i) * 0.5
    })
    street.clouds.forEach((cloud, i) => { cloud.position.x = -22 + i * 13 + Math.sin(time * 0.08 + i) * 3 })
    // The letter floats, then lies flat in front of the slot and slides in once the form is sent.
    posted = letterSent ? (still ? 1 : Math.min(1, posted + delta / 2.4)) : 0
    const down = smooth(posted / 0.55)
    const inside = smooth((posted - 0.6) / 0.4)
    street.letter.position.y = mix(3.4 + Math.abs(Math.sin(time * 1.3)) * 0.9, 2.27, down)
    street.letter.position.z = mix(0.65, 1.3, down) - 1.3 * inside
    street.letter.rotation.set((-Math.PI / 2) * down, 0, Math.sin(time * 1.3) * 0.2 * (1 - down))

    renderer.render(scene, camera)
    if (!still) requestDraw()
  }

  const events = new AbortController()
  const options = { passive: true, signal: events.signal }
  addEventListener('scroll', requestDraw, options)
  addEventListener('resize', requestDraw, options)
  reducedMotion.addEventListener('change', requestDraw, options)

  // The graphics card prepares the materials in the background, so the page stays responsive.
  await renderer.compileAsync(scene, camera)
  holder.append(renderer.domElement)
  requestDraw()

  return {
    postLetter(sent) {
      letterSent = sent
      requestDraw()
    },
    dispose() {
      events.abort()
      cancelAnimationFrame(frame)
      scene.traverse((object) => {
        object.geometry?.dispose()
        object.material?.map?.dispose()
        object.material?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
