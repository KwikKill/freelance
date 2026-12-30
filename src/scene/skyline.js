import * as THREE from 'three'

// Background of the street: simple roofs and three landmarks of Rennes, in pale colours.
// Landmarks stand where they show beside a building or around the square.
export function createSkyline(b, scene, landmarks) {
  const { box, cylinder, place, paint } = b
  const WALL = b.ground.skyline
  const SHADE = b.ground.skylineShade
  const pyramid = (parent, width, height, depth, x, y, z) => {
    const mesh = place(parent, new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4), paint(SHADE)), x, y + height / 2, z)
    mesh.scale.set(width, height, depth)
  }
  // Roof with its ridge parallel to the street
  const roof = (parent, width, height, depth, x, y, z) => {
    const shape = new THREE.Shape([[-depth / 2, 0], [depth / 2, 0], [0, height]].map((p) => new THREE.Vector2(...p)))
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false })
    place(parent, new THREE.Mesh(geometry, paint(SHADE)), x - width / 2, y, z).rotation.y = Math.PI / 2
  }

  // Cathédrale Saint-Pierre: two towers in four stages around a narrow front
  function cathedral(x) {
    const g = b.group(x, 0, -19)
    box(g, 2.6, 9, 3, 0, 0, 0, WALL)
    pyramid(g, 3, 1.3, 3, 0, 9, 0)
    box(g, 0.9, 1.7, 0.1, 0, 5.6, 1.52, SHADE)
    for (const side of [-2.4, 2.4]) {
      let y = 0
      for (const [width, height] of [[2.8, 5.2], [2.5, 3.6], [2.2, 3], [1.8, 2]]) {
        box(g, width, height, width, side, y, 0, WALL)
        y += height
        box(g, width + 0.3, 0.22, width + 0.3, side, y - 0.11, 0, SHADE)
        if (y > 6) box(g, 0.6, height * 0.55, 0.1, side, y - height * 0.8, width / 2 + 0.02, SHADE)
      }
      pyramid(g, 1.7, 0.7, 1.7, side, y, 0)
    }
  }

  // Les Horizons: two joined towers with round corners and a band at each floor
  function horizons(x) {
    const g = b.group(x, 0, -24)
    const bands = []
    for (const [side, height] of [[-2.1, 21], [2.1, 21]]) {
      for (const [dx, dz] of [[-1, 0], [1, 0], [0, 0.9]]) {
        cylinder(g, 1.15, 1.15, height, side + dx, 0, dz, WALL, 20)
        for (let y = 1.5; y < height; y += 1.05) bands.push([side + dx, y + 0.2, dz])
      }
      cylinder(g, 0.8, 0.8, 0.9, side, height, 0, SHADE, 20)
    }
    const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.19, 1.19, 0.4, 20), paint(SHADE), bands.length)
    const matrix = new THREE.Matrix4()
    bands.forEach((band, i) => mesh.setMatrixAt(i, matrix.setPosition(...band)))
    g.add(mesh)
  }

  // Parlement de Bretagne: long stone front, tall slate roofs, a pavilion at each end
  function parliament(x) {
    const g = b.group(x, 0, -19)
    box(g, 19, 6.4, 5, 0, 0, 0, WALL)
    box(g, 19.4, 0.3, 5.4, 0, 6.3, 0, WALL)
    roof(g, 19, 3.6, 5, 0, 6.6, 0)
    for (const side of [-9.6, 9.6]) {
      box(g, 5, 7, 6, side, 0, 0.4, WALL)
      box(g, 5.4, 0.3, 6.4, side, 6.9, 0.4, WALL)
      pyramid(g, 5.2, 4.8, 6, side, 7.2, 0.4)
    }
    for (let i = 0; i < 13; i++) {
      const wing = Math.abs(i - 6) > 4
      for (const [y, height] of [[0.9, 1.6], [3.7, 2]]) box(g, 0.75, height, 0.1, (i - 6) * 1.85, y, wing ? 3.42 : 2.52, SHADE)
    }
    for (const side of [-4, 4]) box(g, 0.8, 3, 0.8, side, 8, -0.5, WALL)
  }

  const builders = { cathedral, horizons, parliament }
  const taken = landmarks.map(([name, x]) => {
    builders[name](x)
    return [x, name === 'parliament' ? 14.5 : 6]
  })
  for (let i = 0; i < 33; i++) {
    const x = -42 + i * 7.1
    if (taken.some(([center, half]) => Math.abs(x - center) < half + 2.6)) continue
    const height = 4 + ((i * 37) % 5) * 0.8
    const z = -20 - (i % 3) * 2.5
    const g = b.group(x, 0, z)
    box(g, 5.4, height, 4, 0, 0, 0, WALL)
    roof(g, 5.8, 2.2, 4.6, 0, height, 0)
    box(g, 0.6, 1.5, 0.6, 1.6, height + 0.9, -0.4, WALL)
    for (let j = 0; j < 3; j++) box(g, 0.7, 1.1, 0.1, -1.6 + j * 1.6, height - 1.9, 2.02, SHADE)
  }
}
