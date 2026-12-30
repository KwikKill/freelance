<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Fixed 3D background. Three.js loads after the text, and the page works without it.
const holder = ref(null)
const stops = ref([])
const current = ref(0)
let scene = null
let unmounted = false

onMounted(async () => {
  const sections = [...document.querySelectorAll('.stop')]
  stops.value = sections.map((section) => ({ id: section.id, label: section.dataset.label }))
  try {
    const { createStreet } = await import('@/scene/street')
    // The shop signs are drawn on canvases, so their font must be ready.
    await document.fonts.load('40px "Dela Gothic One"').catch(() => {})
    if (unmounted) return
    scene = createStreet(holder.value, sections, (index) => { current.value = index })
  } catch (error) {
    console.warn('3D street unavailable', error)
  }
})

onBeforeUnmount(() => {
  unmounted = true
  scene?.dispose()
})
</script>

<template>
  <div ref="holder" class="view" aria-hidden="true" />
  <nav class="dots" aria-label="Sections de la page">
    <a
      v-for="(stop, i) in stops"
      :key="stop.id"
      :href="`#${stop.id}`"
      :aria-label="stop.label"
      :title="stop.label"
      :aria-current="i === current ? 'true' : undefined"
    ><i /></a>
  </nav>
</template>

<style scoped>
.view {
  position: fixed;
  inset: 0;
  background: linear-gradient(var(--sky) 75%, #8fb573 75% 87%, #e6cfae 87%);
}

.view :deep(canvas) {
  display: block;
  width: 100%;
  height: 100%;
}

.dots {
  position: fixed;
  z-index: 4;
  top: 50%;
  right: 20px;
  display: grid;
  gap: 4px;
  transform: translateY(-50%);
}

.dots a {
  display: grid;
  place-items: center;
  width: 44px;
  height: 34px;
}

.dots i {
  width: 14px;
  height: 14px;
  border: 3px solid var(--black);
  border-radius: 50%;
  background: #fff;
}

.dots [aria-current] i {
  width: 20px;
  height: 20px;
  background: var(--gold);
}

@media (max-width: 820px) {
  .dots {
    display: none;
  }
}
</style>
