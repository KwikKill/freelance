import * as THREE from 'three'
import { createGoods } from './goods'
import { createPeople } from './people'
import { hangPicture, PROJECTS } from './pictures'

// Hidden extra: a click on the door of a shop leads inside. Loaded at the first click only.
// The main things stay within 3 units of the middle, to be seen on phones.
const BACK = -3.5 // back wall
const FRUIT = ['#d93a2b', '#f08a24', '#8fbf3f', '#f0c419', '#8a3d74']
const range = (count) => Array.from({ length: count }, (_, i) => i)

export function createInterior(b, name, onTexture) {
  const { box, cylinder, ball, bulb } = b
  const { flowers, crate, books, car, bricks, plan } = createGoods(b)
  const person = createPeople(b)
  const scene = new THREE.Scene()
  const people = []
  const add = (...args) => people.push(person(scene, ...args))

  const room = (wall, floor, trim) => {
    scene.background = new THREE.Color(wall)
    box(scene, 13, 0.2, 26, 0, -0.2, 9, floor)
    for (const i of range(14)) box(scene, 0.03, 0.01, 26, -6 + i * 0.92, 0, 9, trim)
    box(scene, 13, 5.4, 0.2, 0, 0, BACK - 0.1, wall)
    for (const side of [-1, 1]) {
      box(scene, 0.2, 5.4, 26, side * 6.1, 0, 9, wall)
      box(scene, 0.06, 0.3, 26, side * 5.97, 0, 9, trim)
    }
    box(scene, 12, 0.3, 0.06, 0, 0, BACK + 0.03, trim)
    box(scene, 13, 0.2, 26, 0, 5.3, 9, '#fffaf0')
  }
  const counter = (x, z, width, color, top = '#fffaf0') => {
    box(scene, width, 1, 0.8, x, 0, z, color)
    box(scene, width + 0.2, 0.1, 1, x, 1, z, top)
  }
  const register = (x, z) => {
    box(scene, 0.6, 0.25, 0.5, x, 1.1, z, '#26313f')
    box(scene, 0.5, 0.35, 0.06, x, 1.4, z - 0.1, '#26313f').rotation.x = -0.25
  }
  const hangingLamp = (x, z) => {
    cylinder(scene, 0.02, 0.02, 1.4, x, 3.9, z, '#26313f', 6)
    cylinder(scene, 0.12, 0.42, 0.35, x, 3.6, z, '#14120d')
    ball(scene, 0.16, x, 3.6, z, bulb)
  }
  const plant = (x, z) => {
    cylinder(scene, 0.34, 0.24, 0.6, x, 0, z, '#b4593c')
    for (const i of range(6)) ball(scene, 0.3, x + Math.cos(i * 1.05) * 0.25, 0.95 + (i % 3) * 0.3, z + Math.sin(i * 1.05) * 0.25, '#4f9a62')
  }
  const sign = (color, width = 5.5) => b.sign(scene, name, width, 0, 4.4, BACK + 0.04, color)

  const shops = {
    'ATELIER WEB'() {
      room('#f7e3cf', '#b98455', '#94643c')
      sign('#b52a22')
      // Desk with two screens, seen from the front
      box(scene, 4.6, 0.12, 1.5, -0.6, 1.05, -1.2, '#c58f4e')
      for (const x of [-2.7, 1.5]) box(scene, 0.12, 1.05, 1.3, x, 0, -1.2, '#26313f')
      hangPicture(scene, PROJECTS[0], 2.9, 1.8, -1.9, 2.72, BACK + 0.1, onTexture)
      hangPicture(scene, PROJECTS[1], 2.9, 1.8, 1.9, 2.72, BACK + 0.1, onTexture)
      for (const x of [-1.9, 1.9]) box(scene, 3.1, 2, 0.08, x, 1.72, BACK + 0.04, '#14120d')
      box(scene, 1, 0.05, 0.65, -0.9, 1.17, -1, '#c4ccd2')
      box(scene, 1, 0.65, 0.05, -0.9, 1.2, -0.66, '#8b97a1').rotation.x = 0.2
      cylinder(scene, 0.1, 0.08, 0.2, 0.5, 1.17, -0.8, '#d93a2b')
      for (const i of range(3)) box(scene, 0.7, 0.07, 0.5, 1, 1.17 + i * 0.07, -1.3, ['#d93a2b', '#fffaf0', '#2b62b8'][i])
      const logo = b.medallion(scene, 0.012, 3.4, 1.15, -1.6)
      logo.group.rotation.y = -0.3
      cylinder(scene, 0.35, 0.45, 0.45, 3.4, 0, -1.8, '#14120d')
      plant(-3.9, -2.2)
      add(-0.7, -2, '#14120d')
    },
    'CAFÉ DE LA PLACE'() {
      room('#f3d9b1', '#8a5a34', '#6b3d1c')
      sign('#7a3a16', 6.4)
      for (const row of [0, 1]) {
        box(scene, 6.4, 0.1, 0.5, 0, 2.1 + row * 0.85, BACK + 0.25, '#6b3d1c')
        for (const i of range(17)) {
          const x = -2.95 + i * 0.37
          if ((i + row) % 3) cylinder(scene, 0.12, 0.08, 0.2, x, 2.2 + row * 0.85, BACK + 0.3, i % 2 ? '#ffffff' : '#d93a2b', 10)
          else cylinder(scene, 0.05, 0.1, 0.55, x, 2.2 + row * 0.85, BACK + 0.3, ['#2f8052', '#8a3d74', '#d8bb1a'][i % 3], 8)
        }
      }
      counter(0, -1.5, 6.4, '#7a4a26')
      box(scene, 1.4, 0.75, 0.6, -1.9, 1.1, -1.6, '#c4ccd2')
      box(scene, 1.1, 0.2, 0.62, -1.9, 1.35, -1.58, '#26313f')
      for (const i of range(4)) cylinder(scene, 0.11, 0.08, 0.17, 1.5 + i * 0.35, 1.1, -1.3, '#ffffff', 10)
      cylinder(scene, 0.4, 0.4, 0.05, 2.9, 1.3, -1.5, '#ffffff', 20)
      cylinder(scene, 0.08, 0.14, 0.2, 2.9, 1.1, -1.5, '#ffffff')
      for (const i of range(5)) ball(scene, 0.14, 2.9 + Math.cos(i * 1.26) * 0.2, 1.45, -1.5 + Math.sin(i * 1.26) * 0.2, '#c98a3a')
      for (const x of [-2.4, -0.8, 0.8, 2.4]) {
        cylinder(scene, 0.32, 0.32, 0.12, x, 0.75, -0.3, '#d93a2b')
        cylinder(scene, 0.05, 0.22, 0.75, x, 0, -0.3, '#26313f')
      }
      for (const x of [-4.1, 4.1]) hangingLamp(x, -0.9)
      add(0, -2.4, 'waiter')
      add(-4, 0.6, '#2b62b8')
    },
    FLEURISTE() {
      room('#dcebe4', '#c9b08a', '#a58a62')
      sign('#1f6470')
      const colors = ['#e0457b', '#f0c419', '#ffffff', '#8a4fc0', '#f2762e', '#d93a2b', '#f59ac0']
      box(scene, 7.4, 1.2, 0.9, 0, 0, BACK + 0.5, '#c58f4e')
      for (const i of range(7)) flowers(scene, -3.1 + i * 1.03, 1.2, BACK + 0.55, 0.4 + (i % 3) * 0.25, colors[i])
      for (const side of [-1, 1]) for (const i of range(3)) flowers(scene, side * (2.9 + (i % 2) * 0.7), 0, -1.9 + i * 0.85, 0.5, colors[(i + (side > 0 ? 3 : 0)) % 7])
      counter(0, -0.9, 2.8, '#2f8052')
      register(0.9, -0.9)
      // Roll of wrapping paper, lying on the counter
      cylinder(scene, 0.12, 0.12, 0.9, -0.85, 0.77, -0.7, '#f4b8cd').rotation.z = Math.PI / 2
      cylinder(scene, 0.05, 0.05, 1, -0.85, 0.72, -0.7, '#c58f4e').rotation.z = Math.PI / 2
      add(0, -1.8, 'florist')
    },
    ÉPICERIE() {
      room('#e6f0e2', '#c7c2b2', '#a09a88')
      sign('#1f5c3a')
      for (const row of [0, 1, 2]) {
        box(scene, 7.4, 0.1, 0.6, 0, 1.1 + row * 0.85, BACK + 0.3, '#c58f4e')
        for (const i of range(20)) {
          const color = FRUIT[(i * 2 + row) % 5]
          const x = -3.45 + i * 0.363
          if ((Math.floor(i / 4) + row) % 2) box(scene, 0.28, 0.5, 0.3, x, 1.2 + row * 0.85, BACK + 0.35, color)
          else cylinder(scene, 0.13, 0.13, 0.36, x, 1.2 + row * 0.85, BACK + 0.35, color, 12)
        }
      }
      for (const side of [-1, 1]) for (const i of range(3)) crate(scene, side * 3.3, 0.35 + i * 0.05, -2 + i * 1.05, FRUIT[(i + (side > 0 ? 2 : 0)) % 5])
      counter(0, -1, 3, '#2f8052')
      register(0.9, -1)
      cylinder(scene, 0.3, 0.3, 0.05, -0.7, 1.35, -1, '#c4ccd2', 20)
      box(scene, 0.35, 0.25, 0.35, -0.7, 1.1, -1, '#26313f')
      for (const i of range(3)) ball(scene, 0.13, -0.8 + i * 0.12, 1.5, -1 + (i % 2) * 0.12, '#d93a2b')
      add(0, -2, 'grocer')
      add(1.9, 0.6, '#8a3d74')
    },
    GARAGE() {
      room('#d5dde6', '#8d949c', '#737a82')
      sign('#1c468a')
      const lifted = new THREE.Group()
      lifted.position.set(-0.4, 1.35, -1.6)
      scene.add(lifted)
      car(lifted)
      for (const x of [-1.8, 1]) {
        box(scene, 0.35, 1.5, 0.35, x, 0, -1.6, '#f0c419')
        box(scene, 0.5, 0.1, 2.2, x, 1.5, -1.6, '#26313f')
      }
      for (const side of [-1, 1]) for (const i of range(4)) cylinder(scene, 0.45, 0.45, 0.26, side * 3.7, i * 0.27, -2.6, '#26313f', 20)
      box(scene, 2.2, 1.3, 0.06, 4.1, 2.1, BACK + 0.05, '#c58f4e')
      for (const i of range(5)) box(scene, 0.09, 0.5 + (i % 3) * 0.18, 0.06, 3.3 + i * 0.4, 2.4, BACK + 0.12, i % 2 ? '#d93a2b' : '#8b97a1')
      box(scene, 1.3, 1.05, 0.7, 3.2, 0, -0.9, '#d93a2b')
      for (const i of range(3)) box(scene, 1.1, 0.04, 0.04, 3.2, 0.25 + i * 0.3, -0.53, '#c4ccd2')
      add(1.7, 0, 'mechanic')
    },
    GALERIE() {
      room('#fffaf0', '#c58f4e', '#a87539')
      PROJECTS.forEach((url, i) => {
        const x = (i - 1) * 3.6
        box(scene, 3.3, 2.15, 0.1, x, 1.55, BACK + 0.06, '#14120d')
        hangPicture(scene, url, 3.1, 1.95, x, 2.62, BACK + 0.13, onTexture)
        box(scene, 0.5, 0.2, 0.03, x, 1.2, BACK + 0.03, '#d8bb1a')
      })
      sign('#5e2850', 4.4)
      for (const x of [-3.9, -1.3, 1.3, 3.9]) {
        cylinder(scene, 0.05, 0.05, 1, x, 0, -1.9, '#d8bb1a', 10)
        cylinder(scene, 0.22, 0.22, 0.06, x, 0, -1.9, '#d8bb1a')
      }
      for (const x of [-2.6, 0, 2.6]) box(scene, 2.6, 0.06, 0.06, x, 0.85, -1.9, '#8a3d74')
      box(scene, 2.6, 0.18, 0.7, 0, 0.45, 0.4, '#5e2850')
      for (const x of [-1, 1]) box(scene, 0.14, 0.45, 0.6, x, 0, 0.4, '#14120d')
      add(-2.3, -0.7, '#2f8052')
      add(2.4, -0.6, '#c2457c')
    },
    CHANTIER() {
      room('#e3d3b4', '#b9ab92', '#a29478')
      sign('#8a5a12')
      for (const i of range(9)) box(scene, 0.12, 3.6, 0.12, -4 + i, 0, BACK + 0.1, '#c58f4e')
      for (const y of [0.1, 1.8, 3.5]) box(scene, 8.2, 0.12, 0.14, 0, y, BACK + 0.1, '#c58f4e')
      plan(scene, 0, 1.9, BACK + 0.2)
      box(scene, 2.8, 0.1, 1.1, 0, 0.95, -1.4, '#c58f4e')
      for (const x of [-1.1, 1.1]) for (const tilt of [-0.25, 0.25]) box(scene, 0.09, 0.98, 0.09, x + tilt * 0.8, 0, -1.4, '#8a5a34').rotation.z = tilt
      box(scene, 0.8, 0.05, 0.5, -0.5, 1.05, -1.3, '#2b62b8')
      for (const [i, color] of ['#d93a2b', '#2b62b8', '#f0c419'].entries()) {
        cylinder(scene, 0.2, 0.17, 0.36, 2.3 + i * 0.5, 0, -0.6 - i * 0.2, '#c4ccd2')
        cylinder(scene, 0.17, 0.17, 0.02, 2.3 + i * 0.5, 0.355, -0.6 - i * 0.2, color)
      }
      bricks(scene, -3.9, 0, -0.8)
      // Ladder against the wall
      const ladder = new THREE.Group()
      ladder.position.set(3.3, 0, -2.5)
      ladder.rotation.x = -0.22
      scene.add(ladder)
      for (const x of [-0.35, 0.35]) box(ladder, 0.08, 3.6, 0.08, x, 0, 0, '#f0c419')
      for (const i of range(8)) box(ladder, 0.7, 0.06, 0.06, 0, 0.35 + i * 0.42, 0, '#f0c419')
      add(-0.6, -2.3, 'builder')
      add(1.6, -0.2, 'builder')
    },
    LIBRAIRIE() {
      room('#efe4cd', '#8a5a34', '#6b4526')
      sign('#4a3f86')
      for (const [i, x] of [-2.6, 0, 2.6].entries()) {
        for (const side of [-1.27, 1.27]) box(scene, 0.1, 3.6, 0.45, x + side, 0, BACK + 0.25, '#7a5a3c')
        for (const row of [0, 1, 2, 3]) books(scene, x, 0.1 + row * 0.92, BACK + 0.25, 2.45, row + i)
      }
      counter(0, -1.2, 2.8, '#4a3f86')
      register(0.9, -1.2)
      for (const i of range(5)) box(scene, 0.6, 0.12, 0.42, -0.7, 1.1 + i * 0.12, -1.2, ['#d93a2b', '#2b62b8', '#f0c419', '#2f8052', '#c2457c'][i]).rotation.y = i * 0.15
      // Armchair
      box(scene, 1.1, 0.4, 0.95, 3.3, 0.14, -0.7, '#2f8052')
      box(scene, 0.96, 0.14, 0.85, 3.3, 0.54, -0.66, '#3b9a64')
      box(scene, 1.2, 1.35, 0.3, 3.3, 0.16, -1.18, '#2f8052')
      for (const side of [-0.62, 0.62]) {
        box(scene, 0.26, 0.78, 1.1, 3.3 + side, 0.12, -0.7, '#276b45')
        for (const z of [-1.1, -0.3]) box(scene, 0.12, 0.13, 0.12, 3.3 + side, 0, z, '#6b4526')
      }
      plant(-3.6, -1.4)
      add(0, -2.2, '#c2457c')
      add(-2.2, -0.4, '#26313f')
    },
    POSTE() {
      room('#e3e8f6', '#c9c2b0', '#a8a08c')
      sign('#1f3f95', 4)
      box(scene, 6.2, 2.6, 0.1, 0, 1.2, BACK + 0.06, '#1f3f95')
      for (const row of range(4)) {
        for (const i of range(9)) {
          const [x, y] = [-2.72 + i * 0.68, 1.28 + row * 0.63]
          box(scene, 0.6, 0.55, 0.06, x, y, BACK + 0.12, '#fffaf0')
          if ((i * 5 + row * 3) % 4) box(scene, 0.4, 0.26, 0.05, x, y + 0.03, BACK + 0.19, ['#ffffff', '#f0c419', '#e8c9a0'][(i + row) % 3]).rotation.z = ((i % 3) - 1) * 0.12
        }
      }
      counter(0, -1.3, 4.6, '#f0c419', '#1f3f95')
      box(scene, 0.8, 0.5, 0.55, -1.5, 1.1, -1.3, '#c58f4e')
      box(scene, 0.12, 0.51, 0.56, -1.5, 1.1, -1.3, '#e8c9a0')
      cylinder(scene, 0.32, 0.32, 0.05, 1.4, 1.3, -1.3, '#c4ccd2', 20)
      box(scene, 0.4, 0.2, 0.4, 1.4, 1.1, -1.3, '#26313f')
      for (const [x, y, z, size] of [[3.3, 0, -1.6, 1], [3.5, 1, -1.6, 0.7], [-3.4, 0, -1.7, 0.9], [2.9, 0, -0.6, 0.6]]) {
        box(scene, size, size, size, x, y, z, '#c58f4e')
        box(scene, size * 0.15, size + 0.02, size + 0.02, x, y - 0.01, z, '#e8c9a0')
      }
      add(0, -2.2, 'postman')
    },
  }
  shops[name]()

  scene.add(new THREE.HemisphereLight('#ffffff', '#e6d3b4', 2.3))
  const lamp = new THREE.DirectionalLight('#fff1d6', 1.7)
  lamp.position.set(3, 8, 9)
  lamp.castShadow = true
  lamp.shadow.mapSize.set(1024, 1024)
  lamp.shadow.bias = -0.0015
  Object.assign(lamp.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 26 })
  scene.add(lamp)
  // The ceiling and the side walls must not keep this light out
  scene.traverse((object) => { if (object.isMesh && object.scale.z === 26) object.castShadow = false })

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
  return {
    scene,
    camera,
    update(width, height, time) {
      camera.aspect = width / height
      camera.position.set(Math.sin(time * 0.35) * 0.35, 2.7, Math.max(6.9, 7.4 / camera.aspect))
      camera.lookAt(0, 2.6, -2)
      camera.updateProjectionMatrix()
      people.forEach((person, i) => { person.rotation.y = Math.sin(time * 0.7 + i) * 0.25 })
    },
  }
}
