import * as THREE from 'three'
import esport from '@/assets/projects/esportrecrutement.webp'
import insalan from '@/assets/projects/insalan.webp'
import rankup from '@/assets/projects/rankup.webp'
import { TAU } from './builder'
import { createBike } from './bike'
import { createSkyline } from './skyline'

// Position of each stop along the street, in the order of the sections in App.vue.
export const STOPS = [0, 17, 34, 51, 68, 87, 107, 124, 141, 158]

// Builds the whole street and returns the parts that move.
export function buildStreet(b, scene, weather, onTexture) {
  const [workshopX, cafeX, floristX, groceryX, garageX, galleryX, squareX, siteX, bookshopX, postX] = STOPS
  const { box, cylinder, ball } = b

  // Ground
  b.cobbles(box(scene, 260, 0.3, 9, 70, -0.3, 3.6, b.ground.pavement))
  box(scene, 260, 0.3, 8, 70, -0.42, 12, b.ground.road)
  box(scene, 260, 0.3, 30, 70, -0.45, -12, b.ground.grass)
  box(scene, 260, 0.3, 30, 70, -0.44, 31, b.ground.grass)
  box(scene, 260, 0.34, 0.35, 70, -0.3, 8.1, b.ground.kerb)
  for (let i = 0; i < 54; i++) box(scene, 2, 0.02, 0.22, -50 + i * 4.6, -0.12, 12, b.ground.kerb)
  createSkyline(b, scene, [['cathedral', workshopX + 11], ['horizons', floristX + 11], ['parliament', squareX]])

  // Workshop
  const workshop = b.house(workshopX, { width: 8.4, floors: 1, wall: '#fff3df', name: 'ATELIER WEB', front: '#b52a22', shutters: '#3c7f9e', timber: '#b5473a' })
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
  const cafe = b.house(cafeX, { width: 9.5, floors: 2, wall: '#fdebd2', name: 'CAFÉ DE LA PLACE', front: '#7a3a16', shutters: '#2f8052', timber: '#c98a3a' })
  b.shopFront(cafe, -1.9, 4.6)
  b.door(cafe, 2.9, '#43200b')
  b.awning(cafe, -1.9, 5, '#d93a2b')
  // Inside: shelves with bottles and cups, then the counter with the coffee machine
  box(cafe, 4.2, 2.1, 0.04, -1.9, 0.72, 3.3, '#c98f5c')
  for (const y of [1.62, 2.2]) box(cafe, 3.9, 0.07, 0.3, -1.9, y, 3.42, '#6b3d1c')
  for (let i = 0; i < 13; i++) {
    const x = -3.65 + i * 0.29
    if (i % 4 === 3) cylinder(cafe, 0.05, 0.08, 0.36, x, 2.27, 3.45, ['#2f8052', '#8a3d74', '#d8bb1a'][i % 3], 8)
    else cylinder(cafe, 0.09, 0.06, 0.15, x, 2.27, 3.45, i % 2 ? '#ffffff' : '#d93a2b', 10)
    cylinder(cafe, 0.09, 0.06, 0.15, x, 1.69, 3.45, i % 3 ? '#ffffff' : '#2b62b8', 10)
  }
  box(cafe, 4.2, 0.62, 0.36, -1.9, 0.5, 3.5, '#7a4a26')
  box(cafe, 4.4, 0.09, 0.46, -1.9, 1.1, 3.52, '#fffaf0')
  box(cafe, 0.8, 0.42, 0.3, -2.1, 1.19, 3.52, '#c4ccd2')
  box(cafe, 0.62, 0.12, 0.32, -2.1, 1.3, 3.54, '#26313f')
  for (const x of [-3.4, -3.1, -1.2, -0.9, -0.6]) cylinder(cafe, 0.1, 0.07, 0.15, x, 1.19, 3.6, '#ffffff', 10)
  for (const [x, color] of [[-3.4, '#d93a2b'], [0.6, '#2b62b8']]) {
    const table = b.group(cafeX + x, 0, 6)
    cylinder(table, 0.75, 0.75, 0.1, 0, 1, 0, '#fffaf0', 24)
    cylinder(table, 0.05, 0.05, 3.3, 0, 0, 0, '#26313f')
    b.place(table, new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.8, 8), b.paint(color)), 0, 3.4, 0)
    for (const side of [-1.2, 1.2]) cylinder(table, 0.32, 0.32, 0.6, side, 0, 0.1, color)
  }

  // Florist
  const florist = b.house(floristX, { width: 9, floors: 1, wall: '#f7e6dd', name: 'FLEURISTE', front: '#1f6470', shutters: '#1f6470', timber: '#3f6f7d' })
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
  const grocery = b.house(groceryX, { width: 10, floors: 2, wall: '#dfeee2', name: 'ÉPICERIE', front: '#1f5c3a', shutters: '#2f8052', timber: '#4d7d56' })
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
  const garage = b.house(garageX, { width: 10.5, floors: 1, wall: '#dbe6f3', name: 'GARAGE', front: '#1c468a', shutters: '#2b62b8', timber: '#3d5f94' })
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
  const gallery = b.house(galleryX, { width: 14, floors: 1, wall: '#f3dfec', name: 'GALERIE', front: '#5e2850', shutters: '#8a3d74', timber: '#7d4a6e' })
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
  cylinder(scene, 4.4, 4.7, 0.35, squareX, -0.05, 2.6, b.ground.kerb, 48)
  cylinder(scene, 1.7, 2.2, 1, squareX, 0.3, 2.6, '#2a261d', 48)
  const squareLogo = b.medallion(scene, 0.062, squareX, 5.1, 2.6)
  for (const [x, z, scale] of [[-6.4, 1.5, 1.35], [6.4, 1.5, 1.35], [-4, -4, 1.7], [4, -4.5, 1.6], [0, -6, 1.9]]) b.tree(squareX + x, z, scale)

  // Building site, for the steps of a project
  const site = b.house(siteX, { width: 9, floors: 1, wall: '#f4e6c8', name: 'CHANTIER', front: '#8a5a12', shutters: '#b8791c', timber: '#b08442' })
  b.shopFront(site, -1.9, 4.6)
  b.door(site, 2.8, '#4d3209')
  for (const y of [4.5, 6.9]) {
    box(site, 9.8, 0.12, 1.1, 0, y, 4, '#c58f4e')
    box(site, 9.8, 0.07, 0.07, 0, y + 0.95, 4.5, '#8b97a1')
  }
  for (const x of [-4.8, 4.8]) for (const z of [3.5, 4.5]) cylinder(site, 0.06, 0.06, 8.2, x, 0, z, '#8b97a1', 8)
  for (const x of [-1.6, 1.6]) cylinder(site, 0.06, 0.06, 3.6, x, 4.5, 4.5, '#8b97a1', 8)
  for (const [x, z] of [[-3.5, 5.4], [0.7, 5.6]]) {
    box(site, 0.55, 0.06, 0.55, x, 0, z, '#26313f')
    cylinder(site, 0.05, 0.22, 0.7, x, 0.06, z, '#f2762e')
    cylinder(site, 0.12, 0.16, 0.16, x, 0.33, z, '#ffffff')
  }
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - row; i++) box(site, 0.42, 0.24, 0.5, -2.3 + i * 0.45 + row * 0.22, row * 0.25, 5.2, row % 2 ? '#c8603f' : '#b4593c')
  }
  // The plan of the house, in the window
  box(site, 1.9, 1.3, 0.05, -1.9, 1.1, 3.32, '#2b62b8')
  for (const [w, h, x, y] of [[1.3, 0.05, 0, 0.25], [1.3, 0.05, 0, 0.8], [0.05, 0.6, -0.63, 0.25], [0.05, 0.6, 0.63, 0.25], [0.05, 0.6, 0.1, 0.25]]) box(site, w, h, 0.03, -1.9 + x, 1.1 + y, 3.36, '#ffffff')

  // Bookshop
  const bookshop = b.house(bookshopX, { width: 9, floors: 1, wall: '#efe6d6', name: 'LIBRAIRIE', front: '#4a3f86', shutters: '#4a3f86', timber: '#54488a' })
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
  const post = b.house(postX, { width: 9, floors: 1, wall: '#e3e8f6', name: 'POSTE', front: '#1f3f95', shutters: '#1f3f95', timber: '#36539a' })
  b.shopFront(post, -1.9, 4)
  b.door(post, 2.4, '#12265c')
  const mailbox = b.group(postX - 2.4, 0, 5.6)
  cylinder(mailbox, 0.12, 0.12, 1, 0, 0, 0, '#26313f')
  box(mailbox, 1.5, 1.7, 1, 0, 1, 0, '#f0c419')
  box(mailbox, 1.1, 0.14, 0.06, 0, 2.2, 0.52, '#1b2430')
  box(mailbox, 1.6, 0.2, 1.1, 0, 2.7, 0, '#d9ab10')
  const letter = box(mailbox, 0.9, 0.6, 0.04, 0, 3, 0.65, '#ffffff')

  // Evening light: the lamps near the post office also light its front
  for (const [x, width] of [[bookshopX - 1.9, 6.5], [postX - 1.9, 6.5], [postX + 2.4, 3]]) b.lightPool(x, 5.2, width, 4)
  const lampLights = [postX - 3.8, postX + 5.4].map((x) => {
    const light = new THREE.PointLight('#ffb45c', 0, 11, 1.8)
    light.position.set(x, 4.3, 6.8)
    scene.add(light)
    return light
  })
  const starPositions = []
  for (let i = 0; i < 260; i++) starPositions.push(117 + Math.random() * 90, 7 + Math.random() * 32, -30)
  const starGeometry = new THREE.BufferGeometry()
  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3))
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: '#fff3cf', size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }))
  scene.add(stars)

  // Street life
  // Lamps: at the left edge of the buildings, the only place that no panel hides, from this stop or the next one
  for (const x of [workshopX - 5.2, cafeX - 5.3, floristX - 4.3, groceryX - 5.4, garageX - 4.4, squareX - 4.4, siteX - 5.2, bookshopX - 3.9, postX - 3.8, postX + 5.4]) b.lamp(x)
  for (const x of [-9, 8.4, 26, 43, 60, 76.4, 133, 150, 167]) b.tree(x, 0.6, 1.25)
  for (const [x, color] of [[4.6, '#d93a2b'], [56.6, '#f08fb4'], [78.5, '#f0c419'], [163, '#d93a2b']]) b.planter(x, 4.6, color)
  // The cyclist stops right of each door, so nobody stands there
  const people = [
    [0.6, 6.2, '#2b62b8'], [13, 5.9, '#26313f'], [15.6, 5.6, '#d93a2b'], [30.2, 6.4, '#8a3d74'], [31.3, 6.6, '#2f8052', 0.75],
    [35, 6, '#2b62b8'], [53.8, 6.4, '#c9702b'], [63.2, 6.2, '#26313f'], [84, 6.1, '#2f8052'], [86.4, 6.3, '#d93a2b'],
    [87.4, 6.4, '#f08a24', 0.72], [104.4, 6.6, '#2b62b8'], [111.6, 6, '#8a3d74'], [140.4, 6, '#c2457c'], [157.9, 6, '#2f8052'],
  ].map((args) => b.person(...args))
  // Two builders with a helmet, one on the ground and one on the scaffolding
  for (const [x, y, z] of [[-0.6, 0, 6.2], [-2.7, 4.62, 4]]) {
    const builder = b.person(0, 0, '#f2762e')
    const helmet = ball(builder, 0.31, 0, 1.6, 0, '#f0c419')
    helmet.scale.y = 0.75
    b.group(siteX + x, y, z).add(builder)
    people.push(builder)
  }

  const cloudPaint = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.18 })
  const clouds = Array.from({ length: 15 }, (_, i) => {
    const cloud = b.group(-22 + i * 13, 14 + ((i * 5) % 6), -16)
    for (const [x, y, radius] of [[0, 0, 1.5], [1.5, -0.2, 1.1], [-1.5, -0.3, 1]]) ball(cloud, radius, x, y, 0, cloudPaint).castShadow = false
    return cloud
  })

  if (weather === 'snow') for (const [x, z] of [[12, 6.4], [floristX + 6, 1.5], [garageX + 6.6, 1.5], [siteX + 6.2, 1.5], [postX + 6, 1.5]]) b.fir(x, z)
  if (weather === 'rain') {
    // Puddles
    const water = new THREE.MeshLambertMaterial({ color: '#8fa6b4' })
    for (let i = 0; i < 38; i++) {
      const puddle = b.place(scene, new THREE.Mesh(new THREE.CircleGeometry(1, 28), water), -6 + i * 4.7, 0.02, 5.4 + ((i * 11) % 7) * 0.35)
      puddle.rotation.x = -Math.PI / 2
      puddle.scale.set(0.7 + ((i * 7) % 5) * 0.25, 0.28 + ((i * 3) % 4) * 0.07, 1)
      puddle.castShadow = false
    }
  }

  // All the stops but the workshop, where the cyclist starts, and the square
  const rideAlong = createBike(b, scene, [cafeX, floristX, groceryX, garageX, galleryX, bookshopX, postX])

  return { roofSign, roofLogo, squareLogo, gear, letter, people, clouds, rideAlong, lampLights, stars }
}
