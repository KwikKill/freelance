import * as THREE from 'three'
import { groundFor } from './palette'
import { LOGO_PIECES } from './logo'

export const TAU = Math.PI * 2
const WHITE = '#fffaf0'
const DARK = '#26313f'

// Soft round light, brighter in the middle
function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, 'rgba(255, 214, 130, 1)')
  gradient.addColorStop(0.35, 'rgba(255, 196, 96, 0.35)')
  gradient.addColorStop(1, 'rgba(255, 180, 80, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// Building blocks of the street. Every helper takes the parent first, then sizes, then x, y, z.
// y is the bottom of boxes and cylinders, and the centre of spheres.
export function createBuilder(scene, weather) {
  const ground = groundFor(weather)
  const snow = weather === 'snow'
  const materials = new Map()
  const paint = (color) => {
    if (color.isMaterial) return color
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }))
    return materials.get(color)
  }

  // Lit at night: see street.js
  const glass = new THREE.MeshLambertMaterial({ color: '#7fb4c9', emissive: '#ffcf70', emissiveIntensity: 0 })
  const shopWindow = new THREE.MeshLambertMaterial({ color: '#fff0c4', emissive: '#ffc65a', emissiveIntensity: 0.12 })
  const bulb = new THREE.MeshLambertMaterial({ color: '#fff6da', emissive: '#ffd98a', emissiveIntensity: 0 })
  const glowOptions = { map: glowTexture(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }
  const halo = new THREE.SpriteMaterial(glowOptions)
  const groundGlow = new THREE.MeshBasicMaterial(glowOptions)

  // Paving stones on the top of a box, drawn once and repeated
  function cobbles(mesh) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 512
    const context = canvas.getContext('2d')
    const base = new THREE.Color(ground.pavement)
    const tone = (light) => `#${base.clone().offsetHSL(0, 0, light).getHexString()}`
    context.fillStyle = tone(snow ? -0.045 : -0.1)
    context.fillRect(0, 0, 512, 512)
    for (let row = 0; row < 8; row++) {
      for (let i = -1; i < 6; i++) {
        const shade = (((i + 6) % 6) * 7 + row * 5) % 6
        context.fillStyle = tone((shade - 3) * (snow ? 0.004 : 0.013))
        context.beginPath()
        context.roundRect(i * 85.34 + (row % 2) * 42.67 + 3, row * 64 + 3, 79, 58, 12)
        context.fill()
      }
    }
    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.SRGBColorSpace
    map.wrapS = map.wrapT = THREE.RepeatWrapping
    map.repeat.set(mesh.scale.x / 4.5, mesh.scale.z / 4.5)
    map.anisotropy = 8
    const side = mesh.material
    mesh.material = [side, side, new THREE.MeshLambertMaterial({ map }), side, side, side]
  }

  // Same sizes, same geometry: there are hundreds of flowers, fruits and poles.
  const geometries = new Map()
  const shared = (key, create) => {
    if (!geometries.has(key)) geometries.set(key, create())
    return geometries.get(key)
  }

  const unitBox = new THREE.BoxGeometry(1, 1, 1)
  const place = (parent, mesh, x, y, z) => {
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  const group = (x, y, z, scale = 1) => {
    const g = new THREE.Group()
    g.position.set(x, y, z)
    g.scale.setScalar(scale)
    scene.add(g)
    return g
  }
  const box = (parent, w, h, d, x, y, z, color) => {
    const mesh = place(parent, new THREE.Mesh(unitBox, paint(color)), x, y + h / 2, z)
    mesh.scale.set(w, h, d)
    return mesh
  }
  const cylinder = (parent, top, bottom, h, x, y, z, color, sides = 16) =>
    place(parent, new THREE.Mesh(shared(`${top} ${bottom} ${h} ${sides}`, () => new THREE.CylinderGeometry(top, bottom, h, sides)), paint(color)), x, y + h / 2, z)
  const ball = (parent, radius, x, y, z, color, detail = 2) =>
    place(parent, new THREE.Mesh(shared(`${radius} ${detail}`, () => new THREE.IcosahedronGeometry(radius, detail)), paint(color)), x, y, z)

  function sign(parent, text, width, x, y, z, background) {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = Math.round((1024 * 1.15) / width)
    const context = canvas.getContext('2d')
    context.fillStyle = background
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#fff'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    let size = canvas.height * 0.68
    do {
      context.font = `${size}px "Dela Gothic One", sans-serif`
      size -= 3
    } while (size > 10 && context.measureText(text).width > 940)
    context.fillText(text, 512, canvas.height * 0.53)
    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = 8
    const material = new THREE.MeshLambertMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.12 })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, 1.15), material)
    mesh.position.set(x, y, z)
    parent.add(mesh)
  }

  function windowWithShutters(parent, x, y, shutters) {
    box(parent, 1.25, 1.9, 0.14, x, y, 3.02, WHITE)
    box(parent, 0.98, 1.62, 0.1, x, y + 0.14, 3.07, glass)
    box(parent, 0.06, 1.62, 0.12, x, y + 0.14, 3.1, WHITE)
    box(parent, 1.5, 0.14, 0.4, x, y - 0.1, 3.15, WHITE)
    for (const side of [-1, 1]) box(parent, 0.52, 1.9, 0.1, x + side * 0.93, y, 3.06, shutters)
  }

  // Four slopes and a ridge parallel to the street. The bottom is at y = 0.
  function roofGeometry(width, height, depth) {
    const x = width / 2
    const z = depth / 2
    const ridge = x - 1.8
    const [frontLeft, frontRight, backRight, backLeft] = [[-x, 0, z], [x, 0, z], [x, 0, -z], [-x, 0, -z]]
    const [left, right] = [[-ridge, height, 0], [ridge, height, 0]]
    const triangles = [
      frontLeft, frontRight, right, frontLeft, right, left,
      backRight, backLeft, left, backRight, left, right,
      frontRight, backRight, right,
      backLeft, frontLeft, left,
    ]
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(triangles.flat(), 3))
    geometry.computeVertexNormals()
    return geometry
  }

  // December: lights above the sign, and a fir tree
  const lights = ['#ffd35c', '#ff6a55', '#7fd6a0'].map((color) => new THREE.Color(color))
  function garland(parent, width) {
    const count = Math.round(width * 3.8)
    const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.11, 1), new THREE.MeshBasicMaterial(), count)
    const matrix = new THREE.Matrix4()
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      const sag = Math.abs(Math.sin(t * Math.PI * Math.round(width / 1.8)))
      mesh.setMatrixAt(i, matrix.setPosition((t - 0.5) * (width - 0.2), 4.5 - 0.28 * sag, 3.4))
      mesh.setColorAt(i, lights[i % 3])
    }
    parent.add(mesh)
  }
  function fir(x, z) {
    const g = group(x, 0, z)
    cylinder(g, 0.14, 0.16, 0.6, 0, 0, 0, '#7a5a3c')
    for (const [radius, height, y] of [[1.05, 1.5, 1.1], [0.8, 1.3, 2], [0.52, 1.1, 2.8]]) {
      place(g, new THREE.Mesh(new THREE.ConeGeometry(radius, height, 12), paint('#2f7a48')), 0, y, 0)
    }
    ball(g, 0.17, 0, 3.45, 0, '#f0c419')
  }

  // Half-timbered front, as in the old streets of Rennes. One mesh for all the beams of a house.
  function timberFrame(parent, width, floors, color) {
    const beams = [] // [width, height, x, bottom, tilt]
    const count = Math.floor(width / 2.7)
    for (let floor = 0; floor < floors; floor++) {
      const y = 4.4 + floor * 3
      beams.push([width, 0.24, 0, y], [width, 0.16, 0, y + 0.52], [width, 0.2, 0, y + 2.76])
      for (const side of [-1, 1]) beams.push([0.22, 3, side * (width / 2 - 0.11), y])
      for (let i = 0; i <= count; i++) beams.push([0.16, 3, (i - count / 2) * 2.7, y])
      for (let i = 0; i < count; i++) {
        for (const side of [-1, 1]) beams.push([0.1, 0.62, (i - (count - 1) / 2) * 2.7 + side * 0.5, y + 0.1, side * 0.7])
      }
    }
    const mesh = place(parent, new THREE.InstancedMesh(unitBox, paint(color), beams.length), 0, 0, 0)
    const beam = new THREE.Object3D()
    beams.forEach(([w, h, x, y, tilt = 0], i) => {
      beam.position.set(x, y + h / 2, 3.03)
      beam.rotation.z = tilt
      beam.scale.set(w, h, 0.16)
      beam.updateMatrix()
      mesh.setMatrixAt(i, beam.matrix)
    })
  }

  // Returns the group, centred on x, with its height in userData.height.
  function house(x, { width, floors, wall, name, front, shutters, timber }) {
    const g = group(x, 0, 0)
    const height = 4.4 + floors * 3
    box(g, width, height, 6, 0, 0, 0, wall)
    box(g, width, 4.3, 0.24, 0, 0, 3.05, front)
    sign(g, name, width - 0.6, 0, 3.72, 3.19, front)
    box(g, width + 0.5, 0.35, 6.6, 0, height, 0, WHITE)
    const roof = roofGeometry(width + 0.3, 1.9, 6.2)
    place(g, new THREE.Mesh(roof, paint('#4b5563')), 0, height + 0.35, 0)
    if (snow) {
      place(g, new THREE.Mesh(roof, paint('#fbfdff')), 0, height + 0.51, 0).scale.set(1.02, 1, 1.03)
      box(g, width + 0.6, 0.2, 6.75, 0, height + 0.3, 0, '#fbfdff')
      garland(g, width)
    }
    box(g, 0.8, 2, 0.8, width / 2 - 1.4, height + 0.8, -0.6, '#b4593c')
    timberFrame(g, width, floors, timber)
    const count = Math.floor(width / 2.7)
    for (let floor = 0; floor < floors; floor++) {
      for (let i = 0; i < count; i++) windowWithShutters(g, (i - (count - 1) / 2) * 2.7, 5.1 + floor * 3, shutters)
    }
    g.userData.height = height
    g.userData.name = name
    return g
  }

  const shopFront = (parent, x, width) => {
    box(parent, width, 2.5, 0.1, x, 0.55, 3.2, WHITE)
    box(parent, width - 0.25, 2.25, 0.1, x, 0.68, 3.24, shopWindow)
  }
  const doors = [] // they open: see interiors.js
  const door = (parent, x, color) => {
    // The light of the shop, behind the panel. This part does not move: it is the one the pointer looks for.
    const opening = box(parent, 1.38, 2.98, 0.04, x, 0, 3.17, shopWindow)
    const panel = new THREE.Group() // hinges on the right, as the bike hides that side
    panel.position.set(x + 0.7, 0, 3.2)
    parent.add(panel)
    box(panel, 1.4, 2.84, 0.12, -0.7, 0.16, 0, color)
    box(panel, 0.9, 1.6, 0.16, -0.7, 1.1, 0, glass)
    ball(panel, 0.08, -1.2, 1.1, 0.12, '#f0c419')
    opening.userData = { shop: parent.userData.name, panel }
    doors.push(opening)
    box(parent, 1.8, 0.15, 0.8, x, 0, 3.6, '#c9c2b0')
  }
  const awning = (parent, x, width, color) => {
    const count = Math.round(width / 0.62)
    const step = width / count
    for (let i = 0; i < count; i++) {
      box(parent, step, 0.12, 1.7, x - width / 2 + step * (i + 0.5), 2.7, 3.75, i % 2 ? '#ffffff' : color).rotation.x = 0.42
    }
  }

  function tree(x, z, scale = 1) {
    const g = group(x, 0, z, scale)
    cylinder(g, 0.13, 0.17, 1.9, 0, 0, 0, '#7a5a3c')
    ball(g, 1.05, 0, 2.7, 0, ground.leaves)
    ball(g, 0.75, 0.55, 3.3, 0.2, ground.leaves)
    ball(g, 0.7, -0.5, 3.2, -0.1, ground.leaves)
  }
  function lamp(x) {
    const g = group(x, 0, 6.4)
    cylinder(g, 0.07, 0.12, 4.2, 0, 0, 0, DARK)
    ball(g, 0.32, 0, 4.45, 0, bulb)
    const light = new THREE.Sprite(halo)
    light.scale.setScalar(4.6)
    light.position.set(0, 4.45, 0.2)
    g.add(light)
    lightPool(x, 6.2, 8, 5)
  }
  // Light on the pavement, under a lamp or in front of a window
  function lightPool(x, z, width, depth) {
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), groundGlow)
    pool.rotation.x = -Math.PI / 2
    pool.position.set(x, 0.04, z)
    scene.add(pool)
  }
  function planter(x, z, color) {
    const g = group(x, 0, z)
    box(g, 1.3, 0.55, 0.55, 0, 0, 0, '#a5653b')
    for (let i = 0; i < 6; i++) ball(g, 0.2, -0.5 + i * 0.2, 0.68 + 0.1 * (i % 2), 0, i % 2 ? color : '#4f9a62')
  }
  function wheels(parent, xs, radius) {
    for (const x of xs) {
      for (const z of [-1, 1]) cylinder(parent, radius, radius, 0.26, x, 0.3, z, DARK, 20).rotation.x = Math.PI / 2
    }
  }

  // The logo only works on black, so it always stands in front of a black disc with a gold edge.
  const logoGeometries = LOGO_PIECES.map(({ path }) => {
    const shape = new THREE.Shape()
    for (const [command, ...points] of path) {
      const p = points.map((n, i) => (i % 2 ? 60 - n : n - 58))
      if (command === 'M') shape.moveTo(...p)
      else if (command === 'L') shape.lineTo(...p)
      else shape.bezierCurveTo(...p)
    }
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 15, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 2, curveSegments: 26 })
    geometry.computeBoundingBox()
    const center = geometry.boundingBox.getCenter(new THREE.Vector3())
    geometry.translate(-center.x, -center.y, -center.z)
    return { geometry, home: [center.x, center.y] }
  })
  function medallion(parent, scale, x, y, z) {
    const g = new THREE.Group()
    g.scale.setScalar(scale)
    g.position.set(x, y, z)
    parent.add(g)
    const disc = cylinder(g, 59, 59, 8, 0, 0, 0, new THREE.MeshLambertMaterial({ color: '#050505' }), 72)
    disc.rotation.x = Math.PI / 2
    disc.position.set(0, 0, -22)
    const gold = new THREE.MeshLambertMaterial({ color: '#d8bb1a' })
    place(g, new THREE.Mesh(new THREE.TorusGeometry(59, 2.4, 12, 72), gold), 0, 0, -19)
    // Slightly lighter than the flat logo, to stay readable in the shade.
    const pieces = logoGeometries.map(({ geometry, home }, i) => {
      const material = new THREE.MeshLambertMaterial({ color: i < 2 ? '#8d8676' : '#f0c419' })
      const mesh = place(g, new THREE.Mesh(geometry, material), home[0], home[1], 0)
      mesh.userData.home = home
      return mesh
    })
    return { group: g, pieces }
  }

  return { ground, cobbles, group, box, cylinder, ball, place, paint, house, shopFront, door, awning, doors, sign, tree, fir, lamp, lightPool, planter, wheels, medallion, glass, shopWindow, bulb, halo, groundGlow }
}
