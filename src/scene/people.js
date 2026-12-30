import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const DARK = '#26313f'
const SKINS = ['#f0c9a4', '#a86b43', '#e2b088', '#7d4b2d']
const HAIR = ['#2a1c14', '#14120d', '#b4702f', '#5b3a22', '#d9b25a']
const TROUSERS = [DARK, '#5a4634', '#3b4a6b']
const UMBRELLAS = ['#d93a2b', '#d8bb1a', '#2b62b8', '#2f8052']

// Clothes of each trade. `left` and `right` raise the arms, `hold` adds what they carry.
const TRADES = {
  waiter: {
    color: '#fffaf0', apron: '#14120d', right: 1.35,
    hold({ cylinder }, g) {
      cylinder(g, 0.27, 0.27, 0.035, 0.36, 1.32, 0.58, '#c4ccd2', 20)
      for (const [x, z] of [[0.26, 0.63], [0.46, 0.52]]) cylinder(g, 0.07, 0.05, 0.11, x, 1.36, z, '#d93a2b', 10)
    },
  },
  florist: {
    color: '#f4b8cd', apron: '#2f8052', left: 1.05, right: 1.05,
    hold({ cylinder, ball }, g) {
      cylinder(g, 0.17, 0.04, 0.34, 0, 0.98, 0.55, '#fffaf0', 10)
      ;['#e0457b', '#f0c419', '#ffffff', '#8a4fc0', '#e0457b', '#f2762e', '#f59ac0'].forEach((color, i) => {
        const radius = i ? 0.13 : 0
        ball(g, 0.095, Math.cos(i * 1.05) * radius, i ? 1.4 : 1.46, 0.55 + Math.sin(i * 1.05) * radius, color, 1)
      })
    },
  },
  grocer: { color: '#fffaf0', apron: '#2f8052' },
  mechanic: {
    color: '#2b62b8', trousers: '#2b62b8', cap: '#d93a2b', right: 0.9,
    hold({ box }, g) {
      box(g, 0.07, 0.5, 0.05, 0.36, 0.92, 0.5, '#c4ccd2')
      box(g, 0.2, 0.08, 0.05, 0.36, 1.38, 0.5, '#c4ccd2')
      for (const side of [-0.07, 0.07]) box(g, 0.06, 0.16, 0.05, 0.36 + side, 1.42, 0.5, '#c4ccd2')
    },
  },
  postman: {
    color: '#1f3f95', trousers: '#1b2430', cap: '#1f3f95', left: 1,
    hold({ box }, g) { box(g, 0.42, 0.28, 0.03, -0.3, 1.05, 0.52, '#ffffff') },
  },
  builder: { color: '#f2762e', helmet: '#f0c419' },
}

// All the parts of a person in one mesh, coloured by vertex: one draw call instead of twenty.
const clothes = new THREE.MeshLambertMaterial({ vertexColors: true })
function merge(group) {
  group.updateWorldMatrix(true, true)
  const toGroup = group.matrixWorld.clone().invert()
  const parts = []
  group.traverse((mesh) => {
    if (!mesh.isMesh) return
    const part = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()
    part.deleteAttribute('uv')
    part.applyMatrix4(new THREE.Matrix4().multiplyMatrices(toGroup, mesh.matrixWorld))
    const { r, g, b } = mesh.material.color
    const colors = new Float32Array(part.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) colors.set([r, g, b], i)
    part.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    parts.push(part)
  })
  const mesh = new THREE.Mesh(mergeGeometries(parts), clothes)
  mesh.castShadow = mesh.receiveShadow = true
  group.clear()
  group.add(mesh)
}

// Returns a function that puts a person in `parent`. `look` is a trade or a colour.
export function createPeople(b, umbrellas = false) {
  const { box, cylinder, ball, place, paint } = b
  let count = 0
  return function person(parent, x, z, look, scale = 1) {
    const n = count++
    const trade = TRADES[look] ?? { color: look }
    const { color, apron, cap, helmet } = trade
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    g.scale.setScalar(scale * 1.12)
    parent.add(g)

    const skin = SKINS[n % 4]
    const hair = HAIR[n % 5]
    for (const side of [-0.13, 0.13]) {
      cylinder(g, 0.11, 0.09, 0.72, side, 0.06, 0, trade.trousers ?? TROUSERS[n % 3], 10)
      box(g, 0.17, 0.09, 0.3, side, 0, 0.05, '#14120d')
    }
    cylinder(g, 0.21, 0.27, 0.68, 0, 0.72, 0, color, 14)
    ball(g, 0.215, 0, 1.4, 0, color, 1).scale.y = 0.45
    for (const [side, raised] of [[-1, trade.left ?? 0.15], [1, trade.right ?? 0.1]]) {
      const arm = new THREE.Group()
      arm.position.set(side * 0.25, 1.36, 0)
      arm.rotation.set(-raised, 0, side * 0.18)
      g.add(arm)
      cylinder(arm, 0.07, 0.06, 0.55, 0, -0.55, 0, color, 8)
      ball(arm, 0.075, 0, -0.59, 0, skin, 1)
    }
    cylinder(g, 0.07, 0.08, 0.14, 0, 1.42, 0, skin, 8)
    ball(g, 0.23, 0, 1.72, 0, skin)
    ball(g, 0.25, 0, 1.79, -0.05, hair).scale.y = 0.82
    if (n % 2 && !cap && !helmet) ball(g, 0.2, 0, 1.6, -0.14, hair, 1)
    for (const side of [-0.08, 0.08]) ball(g, 0.026, side, 1.72, 0.22, '#14120d', 0)
    if (cap) {
      cylinder(g, 0.25, 0.27, 0.16, 0, 1.84, 0, cap)
      box(g, 0.32, 0.04, 0.22, 0, 1.84, 0.26, cap)
    }
    if (helmet) {
      ball(g, 0.3, 0, 1.85, 0, helmet).scale.y = 0.75
      cylinder(g, 0.34, 0.34, 0.04, 0, 1.83, 0.03, helmet)
    }
    if (apron) {
      box(g, 0.4, 0.72, 0.05, 0, 0.48, 0.27, apron)
      box(g, 0.28, 0.3, 0.05, 0, 1.14, 0.22, apron)
    }
    trade.hold?.(b, g)
    if (!TRADES[look] && n % 3 === 0) box(g, 0.26, 0.24, 0.12, 0.42, 0.55, 0.05, '#c98a3a')
    if (umbrellas && !trade.hold) {
      cylinder(g, 0.025, 0.025, 1.6, 0.36, 0.8, 0.1, DARK, 6)
      place(g, new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.42, 10), paint(UMBRELLAS[n % 4])), 0.36, 2.5, 0.1)
    }
    merge(g)
    return g
  }
}
