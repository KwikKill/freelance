import * as THREE from 'three'
import esport from '@/assets/projects/esportrecrutement.webp'
import insalan from '@/assets/projects/insalan.webp'
import rankup from '@/assets/projects/rankup.webp'

export const PROJECTS = [esport, insalan, rankup]

// Shows an image with the same framing as object-fit: cover, aligned to the top.
export function hangPicture(parent, url, width, height, x, y, z, onLoad) {
  const picture = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial())
  picture.position.set(x, y, z)
  parent.add(picture)
  new THREE.TextureLoader().load(url, (map) => {
    const ratio = map.image.width / map.image.height / (width / height)
    if (ratio > 1) {
      map.repeat.x = 1 / ratio
      map.offset.x = (1 - 1 / ratio) / 2
    } else {
      map.repeat.y = ratio
      map.offset.y = 1 - ratio
    }
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = 8
    picture.material.map = map
    picture.material.needsUpdate = true
    onLoad()
  })
}
