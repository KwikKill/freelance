import * as THREE from 'three'

// Things seen both in the street and inside the shops. Every helper takes the parent first.
export function createGoods({ box, cylinder, ball, wheels, glass }) {
  function flowers(parent, x, y, z, height, color) {
    const bucket = new THREE.Group()
    bucket.position.set(x, y, z)
    parent.add(bucket)
    cylinder(bucket, 0.36, 0.26, 0.7, 0, 0, 0, '#9aa7ad')
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.4
      const spread = 0.09 + 0.032 * i
      const top = 0.95 + height * (0.55 + 0.45 * Math.cos(i * 1.7))
      cylinder(bucket, 0.02, 0.02, top - 0.6, Math.cos(angle) * spread, 0.6, Math.sin(angle) * spread, '#3f8a52', 6)
      ball(bucket, 0.15, Math.cos(angle) * spread * 1.35, top, Math.sin(angle) * spread * 1.35, i % 4 === 3 ? '#5dab70' : color)
    }
  }

  function crate(parent, x, y, z, color) {
    box(parent, 1.15, 0.5, 0.8, x, y, z, '#c58f4e').rotation.x = 0.25
    for (let i = 0; i < 8; i++) {
      const front = i > 3
      ball(parent, 0.17, x - 0.4 + (i % 4) * 0.27, y + (front ? 0.48 : 0.6), z + (front ? 0.17 : -0.15), color)
    }
  }

  const covers = ['#d93a2b', '#2b62b8', '#f0c419', '#2f8052', '#c2457c', '#fffaf0']
  function books(parent, x, y, z, width, row = 0) {
    box(parent, width, 0.08, 0.35, x, y, z, '#7a5a3c')
    const count = Math.floor((width - 0.2) / 0.235)
    for (let i = 0; i < count; i++) {
      const height = 0.55 + (0.25 * ((i * 7 + row * 3) % 5)) / 5
      box(parent, 0.18, height, 0.28, x - ((count - 1) * 0.235) / 2 + i * 0.235, y + 0.08, z, covers[(i * 5 + row) % 6])
    }
  }

  function car(parent) {
    box(parent, 4, 0.8, 1.9, 0, 0.45, 0, '#d93a2b')
    box(parent, 2.2, 0.75, 1.7, -0.2, 1.25, 0, '#ffffff')
    box(parent, 1.9, 0.55, 1.75, -0.2, 1.33, 0, glass)
    wheels(parent, [-1.2, 1.2], 0.42)
  }

  function bricks(parent, x, y, z) {
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 4 - row; i++) box(parent, 0.42, 0.24, 0.5, x + i * 0.45 + row * 0.22, y + row * 0.25, z, row % 2 ? '#c8603f' : '#b4593c')
    }
  }

  // Plan of a house, white on blue
  function plan(parent, x, y, z) {
    box(parent, 1.9, 1.3, 0.05, x, y, z, '#2b62b8')
    for (const [w, h, dx, dy] of [[1.3, 0.05, 0, 0.25], [1.3, 0.05, 0, 0.8], [0.05, 0.6, -0.63, 0.25], [0.05, 0.6, 0.63, 0.25], [0.05, 0.6, 0.1, 0.25]]) box(parent, w, h, 0.03, x + dx, y + dy, z + 0.04, '#ffffff')
  }

  return { flowers, crate, books, car, bricks, plan }
}
