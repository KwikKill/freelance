import * as THREE from 'three'
import esport from '@/assets/projects/esportrecrutement.webp'
import insalan from '@/assets/projects/insalan.webp'
import rankup from '@/assets/projects/rankup.webp'
import { GROUND } from './palette'
import { TAU } from './builder'

// Position of each stop along the street, in the order of the sections in App.vue.
export const STOPS = [0, 17, 34, 51, 68, 87, 107, 124, 141]

// Builds the whole street and returns the parts that move.
export function buildStreet(b, scene, onTexture) {
  const [workshopX, cafeX, floristX, groceryX, garageX, galleryX, squareX, bookshopX, postX] = STOPS
  const { box, cylinder, ball } = b

  // Ground
  box(scene, 260, 0.3, 9, 70, -0.3, 3.6, GROUND.pavement)
  box(scene, 260, 0.3, 8, 70, -0.42, 12, GROUND.road)
  box(scene, 260, 0.3, 30, 70, -0.45, -12, GROUND.grass)
  box(scene, 260, 0.3, 30, 70, -0.44, 31, GROUND.grass)
  box(scene, 260, 0.34, 0.35, 70, -0.3, 8.1, GROUND.kerb)
  for (let i = 0; i < 54; i++) box(scene, 2, 0.02, 0.22, -50 + i * 4.6, -0.12, 12, GROUND.kerb)
  for (let i = 0; i < 30; i++) box(scene, 6, 6 + ((i * 37) % 7), 4, -42 + i * 7.4, -0.3, -20 - (i % 3) * 3, GROUND.skyline)

  // Workshop
  const workshop = b.house(workshopX, { width: 8.4, floors: 1, wall: '#fff3df', name: 'ATELIER WEB', front: '#b52a22', shutters: '#3c7f9e' })
  b.shopFront(workshop, -1.6, 3.8)
  b.door(workshop, 2.4, '#7d1b17')
  b.awning(workshop, -1.6, 4.2, '#d93a2b')
  box(workshop, 1.7, 1.1, 0.1, -1.9, 1.2, 3.36, '#26313f')
  box(workshop, 1.5, 0.9, 0.1, -1.9, 1.3, 3.4, '#8fd8ff')
  box(workshop, 0.9, 0.7, 0.1, -0.3, 1, 3.36, '#f0c419')
  const roof = workshop.userData.height
  // The sign turns around its pole: the disc is 22 units behind the centre of the medallion.
  const roofSign = new THREE.Group()
  roofSign.position.set(-0.3, roof + 3.35, 3)
  workshop.add(roofSign)
  const roofLogo = b.medallion(roofSign, 0.041, 0, 0, 22 * 0.041)
  cylinder(workshop, 0.13, 0.13, 0.65, -0.3, roof + 0.3, 3, '#14120d')
  cylinder(workshop, 0.3, 0.3, 0.12, -0.3, roof + 0.35, 3, '#14120d')

  // Café
  const cafe = b.house(cafeX, { width: 9.5, floors: 2, wall: '#fdebd2', name: 'CAFÉ DE LA PLACE', front: '#7a3a16', shutters: '#2f8052' })
  b.shopFront(cafe, -1.9, 4.6)
  b.door(cafe, 2.9, '#43200b')
  b.awning(cafe, -1.9, 5, '#d93a2b')
  for (const [x, color] of [[-3.4, '#d93a2b'], [0.6, '#2b62b8']]) {
    const table = b.group(cafeX + x, 0, 6)
    cylinder(table, 0.75, 0.75, 0.1, 0, 1, 0, '#fffaf0', 24)
    cylinder(table, 0.05, 0.05, 3.3, 0, 0, 0, '#26313f')
    b.place(table, new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.8, 8), b.paint(color)), 0, 3.4, 0)
    for (const side of [-1.2, 1.2]) cylinder(table, 0.32, 0.32, 0.6, side, 0, 0.1, color)
  }

  // Florist
  const florist = b.house(floristX, { width: 9, floors: 1, wall: '#f7e6dd', name: 'FLEURISTE', front: '#1f6470', shutters: '#1f6470' })
  b.shopFront(florist, -1.7, 4.6)
  b.door(florist, 2.9, '#123f47')
  b.awning(florist, -1.7, 5, '#c2457c')
  const buckets = [[-3.9, 4.5, 0.5, '#e0457b'], [-2.9, 4.8, 0.8, '#f0c419'], [-1.9, 4.5, 0.6, '#ffffff'], [-0.9, 4.8, 0.9, '#8a4fc0'], [0.1, 4.5, 0.5, '#f2762e'], [1.3, 4.6, 0.8, '#d93a2b'], [4.1, 4.4, 1, '#f59ac0']]
  for (const [x, z, height, color] of buckets) {
    const bucket = new THREE.Group()
    bucket.position.set(x, 0, z)
    florist.add(bucket)
    cylinder(bucket, 0.36, 0.26, 0.7, 0, 0, 0, '#9aa7ad')
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.4
      const spread = 0.09 + 0.032 * i
      const top = 0.95 + height * (0.55 + 0.45 * Math.cos(i * 1.7))
      cylinder(bucket, 0.02, 0.02, top - 0.6, Math.cos(angle) * spread, 0.6, Math.sin(angle) * spread, '#3f8a52', 6)
      ball(bucket, 0.15, Math.cos(angle) * spread * 1.35, top, Math.sin(angle) * spread * 1.35, i % 4 === 3 ? '#5dab70' : color)
    }
  }
  ;['#e0457b', '#ffffff', '#f0c419', '#8a4fc0', '#f2762e'].forEach((color, i) => {
    cylinder(florist, 0.2, 0.15, 0.3, -3.4 + i * 0.85, 1.05, 3.45, '#c58f4e')
    ball(florist, 0.26, -3.4 + i * 0.85, 1.55, 3.45, color)
  })

  // Grocery
  const grocery = b.house(groceryX, { width: 10, floors: 2, wall: '#dfeee2', name: 'ÉPICERIE', front: '#1f5c3a', shutters: '#2f8052' })
  b.shopFront(grocery, -2.4, 3.8)
  b.shopFront(grocery, 2.9, 3)
  b.door(grocery, 0.3, '#143d27')
  b.awning(grocery, -2.4, 4.2, '#2f8052')
  b.awning(grocery, 2.9, 3.4, '#2f8052')
  for (const [color, x] of [['#d93a2b', -3.7], ['#f08a24', -2.4], ['#8fbf3f', -1.1], ['#8a3d74', 2.2], ['#f0c419', 3.5]]) {
    box(grocery, 1.15, 0.5, 0.8, x, 0.35, 4.4, '#c58f4e').rotation.x = 0.25
    for (let i = 0; i < 8; i++) {
      const front = i > 3
      ball(grocery, 0.17, x - 0.4 + (i % 4) * 0.27, front ? 0.83 : 0.95, front ? 4.57 : 4.25, color)
    }
  }

  // Garage
  const garage = b.house(garageX, { width: 10.5, floors: 1, wall: '#dbe6f3', name: 'GARAGE', front: '#1c468a', shutters: '#2b62b8' })
  for (let i = 0; i < 6; i++) box(garage, 5.4, 0.38, 0.12, -2, 0.6 + i * 0.44, 3.3, i % 2 ? '#c9d3df' : '#e8eef5')
  b.door(garage, 3.4, '#12305f')
  const car = b.group(garageX - 2, 0, 6.2)
  box(car, 4, 0.8, 1.9, 0, 0.45, 0, '#d93a2b')
  box(car, 2.2, 0.75, 1.7, -0.2, 1.25, 0, '#ffffff')
  box(car, 1.9, 0.55, 1.75, -0.2, 1.33, 0, b.glass)
  b.wheels(car, [-1.2, 1.2], 0.42)
  const gear = b.group(garageX + 3.3, garage.userData.height + 1.6, 2)
  const hub = cylinder(gear, 1, 1, 0.4, 0, 0, 0, '#f0c419', 24)
  hub.rotation.x = Math.PI / 2
  hub.position.y = 0
  for (let i = 0; i < 8; i++) {
    const angle = (i * TAU) / 8
    const tooth = box(gear, 0.42, 0.5, 0.4, 0, 0, 0, '#f0c419')
    tooth.position.set(Math.cos(angle) * 1.15, Math.sin(angle) * 1.15, 0)
    tooth.rotation.z = angle + Math.PI / 2
  }

  // Gallery, with the real projects in the windows
  const gallery = b.house(galleryX, { width: 14, floors: 1, wall: '#f3dfec', name: 'GALERIE', front: '#5e2850', shutters: '#8a3d74' })
  const loader = new THREE.TextureLoader()
  ;[esport, insalan, rankup].forEach((url, i) => {
    const x = -4.5 + i * 4.5
    const [width, height] = [3.7, 2.35]
    box(gallery, 4, 2.65, 0.12, x, 0.5, 3.22, '#fffaf0')
    const picture = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial())
    picture.position.set(x, 1.83, 3.31)
    gallery.add(picture)
    loader.load(url, (map) => {
      // Same framing as object-fit: cover, aligned to the top
      const ratio = map.image.width / map.image.height / (width / height)
      if (ratio > 1) {
        map.repeat.x = 1 / ratio
        map.offset.x = (1 - 1 / ratio) / 2
      } else {
        map.repeat.y = ratio
        map.offset.y = 1 - ratio
      }
      map.colorSpace = THREE.SRGBColorSpace
      picture.material.map = map
      picture.material.needsUpdate = true
      onTexture()
    })
  })

  // Square
  cylinder(scene, 4.4, 4.7, 0.35, squareX, -0.05, 2.6, GROUND.kerb, 48)
  cylinder(scene, 1.7, 2.2, 1, squareX, 0.3, 2.6, '#2a261d', 48)
  const squareLogo = b.medallion(scene, 0.062, squareX, 5.1, 2.6)
  for (const [x, z, scale] of [[-6.4, 1.5, 1.35], [6.4, 1.5, 1.35], [-4, -4, 1.7], [4, -4.5, 1.6], [0, -6, 1.9]]) b.tree(squareX + x, z, scale)

  // Bookshop
  const bookshop = b.house(bookshopX, { width: 9, floors: 1, wall: '#efe6d6', name: 'LIBRAIRIE', front: '#4a3f86', shutters: '#4a3f86' })
  b.shopFront(bookshop, -1.9, 4.6)
  b.door(bookshop, 2.8, '#2a2353')
  const covers = ['#d93a2b', '#2b62b8', '#f0c419', '#2f8052', '#c2457c', '#fffaf0']
  for (let shelf = 0; shelf < 2; shelf++) {
    box(bookshop, 4.2, 0.08, 0.35, -1.9, 1 + shelf * 1.05, 3.42, '#7a5a3c')
    for (let i = 0; i < 17; i++) {
      const height = 0.55 + (0.25 * ((i * 7 + shelf * 3) % 5)) / 5
      box(bookshop, 0.18, height, 0.28, -3.8 + i * 0.235, 1.08 + shelf * 1.05, 3.42, covers[(i * 5 + shelf) % 6])
    }
  }
  box(bookshop, 1.5, 0.9, 0.7, 1.1, 0, 4.6, '#a5653b')
  for (let i = 0; i < 6; i++) box(bookshop, 0.17, 0.45, 0.5, 0.55 + i * 0.22, 0.85, 4.6, ['#d93a2b', '#fffaf0', '#2b62b8'][i % 3])

  // Post office
  const post = b.house(postX, { width: 9, floors: 1, wall: '#e3e8f6', name: 'POSTE', front: '#1f3f95', shutters: '#1f3f95' })
  b.shopFront(post, -1.9, 4)
  b.door(post, 2.4, '#12265c')
  const mailbox = b.group(postX - 2.4, 0, 5.6)
  cylinder(mailbox, 0.12, 0.12, 1, 0, 0, 0, '#26313f')
  box(mailbox, 1.5, 1.7, 1, 0, 1, 0, '#f0c419')
  box(mailbox, 1.1, 0.14, 0.06, 0, 2.2, 0.52, '#1b2430')
  box(mailbox, 1.6, 0.2, 1.1, 0, 2.7, 0, '#d9ab10')
  const letter = box(mailbox, 0.9, 0.6, 0.04, 0, 3, 0.65, '#ffffff')

  // Street life
  for (const x of [-6, 8.8, 25.6, 42.6, 59.4, 77, 97, 116.4, 132.6, 148]) b.lamp(x)
  for (const x of [-9, 8.4, 26, 43, 60, 76.4, 133, 150]) b.tree(x, 0.6, 1.25)
  for (const [x, color] of [[4.6, '#d93a2b'], [56.6, '#f08fb4'], [78.5, '#f0c419'], [146, '#d93a2b']]) b.planter(x, 4.6, color)
  const people = [
    [3.6, 6.2, '#2b62b8'], [13, 5.9, '#26313f'], [19.4, 5.6, '#d93a2b'], [30.2, 6.4, '#8a3d74'], [31.3, 6.6, '#2f8052', 0.75],
    [37.2, 6, '#2b62b8'], [53.8, 6.4, '#c9702b'], [72.6, 6, '#26313f'], [84, 6.1, '#2f8052'], [90, 6.3, '#d93a2b'],
    [91, 6.4, '#f08a24', 0.72], [102.6, 6.2, '#2b62b8'], [111.6, 6, '#8a3d74'], [126.8, 6, '#c2457c'], [142.6, 6, '#2f8052'],
  ].map((args) => b.person(...args))

  const cloudPaint = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.18 })
  const clouds = Array.from({ length: 15 }, (_, i) => {
    const cloud = b.group(-22 + i * 13, 14 + ((i * 5) % 6), -16)
    for (const [x, y, radius] of [[0, 0, 1.5], [1.5, -0.2, 1.1], [-1.5, -0.3, 1]]) ball(cloud, radius, x, y, 0, cloudPaint).castShadow = false
    return cloud
  })

  const van = b.group(-50, 0, 12)
  box(van, 4.4, 2.2, 2, 0, 0.5, 0, '#fffaf0')
  box(van, 1.5, 1.5, 1.95, 2.7, 0.5, 0, '#fffaf0')
  box(van, 0.7, 0.7, 1.97, 2.95, 1.25, 0, b.glass)
  box(van, 5.9, 0.25, 2.04, 0.7, 0.9, 0, '#d93a2b')
  b.wheels(van, [-1.3, 2.4], 0.46)
  b.medallion(van, 0.0145, -0.4, 1.75, 1.12).group.scale.z = 0.004

  return { roofSign, roofLogo, squareLogo, gear, letter, people, clouds, van }
}
