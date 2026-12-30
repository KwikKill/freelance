import * as THREE from 'three'
import { GROUND } from './palette'
import { LOGO_PIECES } from './logo'

export const TAU = Math.PI * 2
const WHITE = '#fffaf0'
const DARK = '#26313f'

// Building blocks of the street. Every helper takes the parent first, then sizes, then x, y, z.
// y is the bottom of boxes and cylinders, and the centre of spheres.
export function createBuilder(scene) {
  const materials = new Map()
  const paint = (color) => {
    if (color.isMaterial) return color
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.85 }))
    return materials.get(color)
  }

  // Lit at night: see street.js
  const glass = new THREE.MeshStandardMaterial({ color: '#7fb4c9', emissive: '#ffcf70', emissiveIntensity: 0, roughness: 0.3 })
  const shopWindow = new THREE.MeshStandardMaterial({ color: '#fff0c4', emissive: '#ffc65a', emissiveIntensity: 0.12 })
  const bulb = new THREE.MeshStandardMaterial({ color: '#fff6da', emissive: '#ffd98a', emissiveIntensity: 0 })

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
    place(parent, new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, h, sides), paint(color)), x, y + h / 2, z)
  const ball = (parent, radius, x, y, z, color) =>
    place(parent, new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 2), paint(color)), x, y, z)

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
    const material = new THREE.MeshStandardMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.12 })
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

  // Returns the group, centred on x, with its height in userData.height.
  function house(x, { width, floors, wall, name, front, shutters }) {
    const g = group(x, 0, 0)
    const height = 4.4 + floors * 3
    box(g, width, height, 6, 0, 0, 0, wall)
    box(g, width, 4.3, 0.24, 0, 0, 3.05, front)
    sign(g, name, width - 0.6, 0, 3.72, 3.19, front)
    box(g, width + 0.5, 0.35, 6.6, 0, height, 0, WHITE)
    place(g, new THREE.Mesh(roofGeometry(width + 0.3, 1.9, 6.2), paint('#4b5563')), 0, height + 0.35, 0)
    box(g, 0.8, 2, 0.8, width / 2 - 1.4, height + 0.8, -0.6, '#b4593c')
    const count = Math.floor(width / 2.7)
    for (let floor = 0; floor < floors; floor++) {
      for (let i = 0; i < count; i++) windowWithShutters(g, (i - (count - 1) / 2) * 2.7, 5.1 + floor * 3, shutters)
    }
    g.userData.height = height
    return g
  }

  const shopFront = (parent, x, width) => {
    box(parent, width, 2.5, 0.1, x, 0.55, 3.2, WHITE)
    box(parent, width - 0.25, 2.25, 0.1, x, 0.68, 3.24, shopWindow)
  }
  const door = (parent, x, color) => {
    box(parent, 1.4, 3, 0.12, x, 0, 3.2, color)
    box(parent, 0.9, 1.6, 0.1, x, 1.1, 3.25, glass)
    ball(parent, 0.08, x + 0.5, 1.1, 3.32, '#f0c419')
    box(parent, 1.8, 0.15, 0.8, x, 0, 3.6, '#c9c2b0')
  }
  const awning = (parent, x, width, color) => {
    const count = Math.round(width / 0.62)
    const step = width / count
    for (let i = 0; i < count; i++) {
      box(parent, step, 0.12, 1.7, x - width / 2 + step * (i + 0.5), 2.7, 3.75, i % 2 ? '#ffffff' : color).rotation.x = 0.42
    }
  }

  function person(x, z, color, scale = 1) {
    const g = group(x, 0, z, scale)
    cylinder(g, 0.2, 0.36, 1.25, 0, 0, 0, color)
    ball(g, 0.29, 0, 1.5, 0, '#f0c9a4')
    return g
  }
  function tree(x, z, scale = 1) {
    const g = group(x, 0, z, scale)
    cylinder(g, 0.13, 0.17, 1.9, 0, 0, 0, '#7a5a3c')
    ball(g, 1.05, 0, 2.7, 0, GROUND.leaves)
    ball(g, 0.75, 0.55, 3.3, 0.2, GROUND.leaves)
    ball(g, 0.7, -0.5, 3.2, -0.1, GROUND.leaves)
  }
  function lamp(x) {
    const g = group(x, 0, 6.4)
    cylinder(g, 0.07, 0.12, 4.2, 0, 0, 0, DARK)
    ball(g, 0.32, 0, 4.45, 0, bulb)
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
    const disc = cylinder(g, 59, 59, 8, 0, 0, 0, new THREE.MeshStandardMaterial({ color: '#050505', roughness: 0.55 }), 72)
    disc.rotation.x = Math.PI / 2
    disc.position.set(0, 0, -22)
    const gold = new THREE.MeshStandardMaterial({ color: '#d8bb1a', roughness: 0.4 })
    place(g, new THREE.Mesh(new THREE.TorusGeometry(59, 2.4, 12, 72), gold), 0, 0, -19)
    // Slightly lighter than the flat logo, to stay readable in the shade.
    const pieces = logoGeometries.map(({ geometry, home }, i) => {
      const material = new THREE.MeshStandardMaterial({ color: i < 2 ? '#8d8676' : '#f0c419', roughness: 0.4 })
      const mesh = place(g, new THREE.Mesh(geometry, material), home[0], home[1], 0)
      mesh.userData.home = home
      return mesh
    })
    return { group: g, pieces }
  }

  return { group, box, cylinder, ball, place, paint, house, shopFront, door, awning, person, tree, lamp, planter, wheels, medallion, glass, shopWindow, bulb }
}
