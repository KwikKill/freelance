import * as THREE from 'three'
import { LOGO_PIECES, toSvgPath } from './logo'

const UP = new THREE.Vector3(0, 1, 0)
const BESIDE = 3.3 // where the bike waits, right of the middle of the building
const FLIGHT = 1.3 // seconds in the air
const PAUSE = 1.1 // seconds between two throws
const clamp = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x))

// Cyclist who follows the visit and throws flyers in front of the shops.
// `shops` holds the position of each shop along the street.
export function createBike(b, scene, shops) {
  const { box, ball, place, paint } = b
  const bike = b.group(BESIDE, 0, 7.4, 1.15)
  const point = (x, y, z = 0) => new THREE.Vector3(x, y, z)

  // A tube between two points, which can move later
  const tubeGeometry = new THREE.CylinderGeometry(1, 1, 1, 10)
  const stretch = (mesh, from, to) => {
    const line = to.clone().sub(from)
    mesh.position.copy(from).addScaledVector(line, 0.5)
    mesh.scale.y = line.length()
    mesh.quaternion.setFromUnitVectors(UP, line.normalize())
  }
  const tube = (parent, from, to, radius, color) => {
    const mesh = place(parent, new THREE.Mesh(tubeGeometry, paint(color)), 0, 0, 0)
    mesh.scale.set(radius, 1, radius)
    stretch(mesh, from, to)
    return mesh
  }

  // Bike
  const wheels = [-0.85, 0.85].map((x) => {
    const wheel = new THREE.Group()
    wheel.position.set(x, 0.58, 0)
    bike.add(wheel)
    place(wheel, new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 10, 32), paint('#14120d')), 0, 0, 0)
    for (let i = 0; i < 4; i++) {
      const [c, s] = [Math.cos((i * Math.PI) / 4) * 0.5, Math.sin((i * Math.PI) / 4) * 0.5]
      tube(wheel, point(-c, -s), point(c, s), 0.012, '#c9c2b0')
    }
    return wheel
  })
  const frame = [[-0.85, 0.58, -0.1, 0.55], [-0.1, 0.55, -0.35, 1.3], [-0.35, 1.2, 0.6, 1.25], [0.6, 1.25, -0.1, 0.55], [-0.85, 0.58, -0.35, 1.2], [0.85, 0.58, 0.55, 1.5]]
  for (const [x1, y1, x2, y2] of frame) tube(bike, point(x1, y1), point(x2, y2), 0.05, '#d8bb1a')
  box(bike, 0.4, 0.09, 0.2, -0.37, 1.32, 0, '#14120d')
  box(bike, 0.1, 0.07, 0.6, 0.5, 1.5, 0, '#14120d')
  box(bike, 0.75, 0.6, 0.7, -0.98, 1.2, 0, '#14120d')
  for (const side of [1, -1]) {
    const logo = b.medallion(bike, 0.0045, -0.98, 1.5, side * 0.45).group
    logo.scale.z = 0.002
    if (side < 0) logo.rotation.y = Math.PI
  }

  // Rider
  const hip = point(-0.3, 1.42)
  const shoulder = point(0.02, 2.12)
  tube(bike, hip, point(0.02, 2.2), 0.2, '#d93a2b')
  ball(bike, 0.25, 0.15, 2.55, 0, '#f0c9a4')
  ball(bike, 0.29, 0.12, 2.65, 0, '#14120d').scale.y = 0.75
  const legs = [0.13, -0.13].map((z) => ({
    z,
    thigh: tube(bike, hip, point(0, 1), 0.11, '#26313f'),
    shin: tube(bike, point(0, 1), point(0, 0.5), 0.09, '#26313f'),
    shoe: box(bike, 0.28, 0.1, 0.14, 0, 0.3, z, '#14120d'),
  }))
  const pedal = (angle) => {
    legs.forEach(({ z, thigh, shin, shoe }, i) => {
      const turn = angle + i * Math.PI
      const top = point(hip.x, hip.y, z)
      const foot = point(-0.1 + Math.cos(turn) * 0.2, 0.6 + Math.sin(turn) * 0.2, z)
      // Knee in front of the line between the hip and the foot
      const line = foot.clone().sub(top)
      const bend = Math.sqrt(Math.max(0, 0.55 ** 2 - line.lengthSq() / 4))
      const knee = top.clone().addScaledVector(line, 0.5)
      line.normalize()
      knee.x += -line.y * bend
      knee.y += line.x * bend
      stretch(thigh, top, knee)
      stretch(shin, knee, foot)
      shoe.position.set(foot.x + 0.06, foot.y - 0.04, z)
    })
  }
  tube(bike, point(0.02, 2.1, 0.2), point(0.5, 1.58, 0.24), 0.075, '#d93a2b')
  // The other arm takes the flyers out of the box and throws them
  const arm = new THREE.Group()
  arm.position.set(shoulder.x, shoulder.y, -0.22)
  bike.add(arm)
  tube(arm, point(0, 0), point(0, -0.68), 0.075, '#d93a2b')
  ball(arm, 0.09, 0, -0.72, 0, '#f0c9a4')
  const REST = 0.75 // hand on the handlebars
  const moveArm = (throwTime) => {
    // Back to the box, over the head, then down to the handlebars
    if (throwTime < -0.45 || throwTime > 0.5) arm.rotation.z = REST
    else if (throwTime < -0.2) arm.rotation.z = THREE.MathUtils.lerp(REST, -1.1, smooth((throwTime + 0.45) / 0.25))
    else if (throwTime < 0) arm.rotation.z = THREE.MathUtils.lerp(-1.1, -3.3, smooth((throwTime + 0.2) / 0.2))
    else arm.rotation.z = THREE.MathUtils.lerp(-3.3, REST - Math.PI * 2, smooth(throwTime / 0.5))
  }

  // Flyers: each shop has its own, with a place on the pavement
  const flyerGeometry = new THREE.PlaneGeometry(0.5, 0.7)
  const paper = new THREE.MeshLambertMaterial({ map: flyerTexture(), side: THREE.DoubleSide })
  const spots = [[0.9, 6.9], [-1.5, 7.2], [2, 5.7]]
  const visits = shops.map((x) => ({
    x,
    start: null,
    flyers: spots.map(([dx, z], i) => {
      const mesh = place(scene, new THREE.Mesh(flyerGeometry, paper), 0, 0, 0)
      mesh.rotation.order = 'YXZ'
      mesh.visible = false
      return { mesh, from: null, to: point(x + dx, 0.06, z), yaw: [0.5, -0.35, 0.15][i] }
    }),
  }))
  const land = ({ mesh, to, yaw }) => {
    mesh.visible = true
    mesh.position.copy(to)
    mesh.rotation.set(-Math.PI / 2, yaw, 0)
  }

  let x = null
  let facing = 0
  let distance = 0
  pedal(0)
  moveArm(1)

  // `target` is the position of the visit along the street
  return function update(target, time, delta, still) {
    const goal = target + BESIDE
    if (still) {
      bike.position.x = goal
      visits.forEach((visit) => visit.flyers.forEach(land))
      return
    }
    x ??= goal
    // Too far to catch up, after a click in the menu: start again just outside the view
    if (Math.abs(goal - x) > 30) x = goal - Math.sign(goal - x) * 30
    const step = (goal - x) * (1 - Math.exp(-delta * 2.2))
    x += step
    distance += step
    bike.position.x = x

    const speed = step / Math.max(delta, 0.001)
    if (Math.abs(speed) > 0.6) facing = speed < 0 ? Math.PI : 0
    bike.rotation.y += (facing - bike.rotation.y) * (1 - Math.exp(-delta * 7))
    wheels.forEach((wheel) => { wheel.rotation.z = -Math.abs(distance) / 0.66 })
    pedal(-distance * 0.8 * (facing ? -1 : 1))

    let sinceThrow = 1
    for (const visit of visits) {
      const away = Math.abs(goal - BESIDE - visit.x)
      if (away > 12) {
        // Out of sight: ready for the next visit
        visit.start = null
        visit.flyers.forEach((flyer) => { flyer.mesh.visible = false; flyer.from = null })
        continue
      }
      if (visit.start === null && away < 3 && Math.abs(x - goal) < 4) visit.start = time + 0.5
      if (visit.start === null) continue
      visit.flyers.forEach((flyer, i) => {
        const elapsed = time - visit.start - i * PAUSE
        if (elapsed > -0.45 && elapsed < 0.5) sinceThrow = elapsed
        if (elapsed < 0) return
        flyer.from ??= point(x, 3.3, 7.2)
        const progress = elapsed / FLIGHT
        if (progress >= 1) return land(flyer)
        flyer.mesh.visible = true
        flyer.mesh.position.lerpVectors(flyer.from, flyer.to, progress)
        flyer.mesh.position.y += Math.sin(Math.PI * progress) * 1.1
        // Flutters, then lies flat
        const flutter = 1 - smooth((progress - 0.6) / 0.4)
        flyer.mesh.rotation.set(-Math.PI / 2 + Math.sin(elapsed * 9) * 1.2 * flutter, flyer.yaw + elapsed * 4 * flutter, Math.cos(elapsed * 7) * 0.7 * flutter)
      })
    }
    moveArm(sinceThrow)
  }
}

function flyerTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 200
  canvas.height = 280
  const context = canvas.getContext('2d')
  context.fillStyle = '#fffaf0'
  context.fillRect(0, 0, 200, 280)
  context.fillStyle = '#14120d'
  context.beginPath()
  context.arc(100, 98, 72, 0, Math.PI * 2)
  context.fill()
  context.fillRect(28, 196, 144, 18)
  context.fillRect(48, 230, 104, 14)
  context.translate(39, 38)
  for (const piece of LOGO_PIECES) {
    context.fillStyle = piece.color
    context.fill(new Path2D(toSvgPath(piece)))
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
