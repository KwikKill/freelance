<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { currentStop, messageSent } from '@/state'
import { getWeather } from '@/weather'
import LogoMark from './LogoMark.vue'

// Fixed 3D background and plan of the street. Three.js loads after the text, and the page works without it.
const holder = ref(null)
const stops = ref([])
const ready = ref(false) // the street has been drawn once
let scene = null
let observer = null
let unmounted = false

onMounted(async () => {
  const sections = [...document.querySelectorAll('.stop')]
  stops.value = sections.map(({ id, dataset }) => ({ id, label: dataset.label, short: dataset.short, color: dataset.color }))

  // The current stop is the section crossing the middle of the screen.
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) currentStop.value = entry.target.id
  }, { rootMargin: '-50% 0px' })
  sections.forEach((section) => observer.observe(section))

  try {
    const [{ createStreet }, weather] = await Promise.all([
      import('@/scene/street'),
      getWeather(),
      // The shop signs are drawn on canvases, so their font must be ready.
      document.fonts.load('40px "Dela Gothic One"').catch(() => {}),
    ])
    if (unmounted) return
    scene = await createStreet(holder.value, sections, weather)
    if (unmounted) scene.dispose()
    else {
      scene.postLetter(messageSent.value)
      requestAnimationFrame(() => requestAnimationFrame(() => { ready.value = true }))
    }
  } catch (error) {
    console.warn('3D street unavailable', error)
  }
})

watch(messageSent, (sent) => scene?.postLetter(sent))

onBeforeUnmount(() => {
  unmounted = true
  observer?.disconnect()
  scene?.dispose()
})
</script>

<template>
  <div ref="holder" class="view" :class="{ ready }" aria-hidden="true" />
  <nav class="plan" aria-label="Plan de la rue">
    <a
      v-for="stop in stops"
      :key="stop.id"
      :href="`#${stop.id}`"
      :aria-label="stop.label"
      :title="stop.label"
      :aria-current="stop.id === currentStop ? 'location' : undefined"
    >
      <!-- The offers table stands on the square, where there is no building. -->
      <span v-if="stop.id === 'tarifs'" class="square"><LogoMark /></span>
      <svg v-else viewBox="0 0 34 30" width="29" height="26" aria-hidden="true">
        <path d="M8 2h18l6 9H2z" fill="#7d8796" />
        <path d="M4 11h26v9H4z" fill="#fffaf0" />
        <path d="M4 19h26v11H4z" :fill="stop.color" />
        <path d="M7 13h4v4H7zm8 0h4v4h-4zm8 0h4v4h-4z" fill="#7fb4c9" />
        <path d="M21 22h6v8h-6z" fill="#14120d" />
      </svg>
      <span class="name">{{ stop.short }}</span>
    </a>
  </nav>
</template>

<style scoped>
.view {
  position: fixed;
  inset: 0;
  background: linear-gradient(var(--sky) 73%, var(--grass) 73% 84%, var(--pavement) 84% 94%, var(--road) 94%);
}

.view :deep(canvas) {
  display: block;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.2s;
}

.view.ready :deep(canvas) {
  opacity: 1;
}

.plan {
  position: fixed;
  z-index: 3;
  right: 16px;
  bottom: 14px;
  display: flex;
  padding: 4px;
  border-radius: 13px;
  background: var(--black);
  color: #fff;
}

.plan a {
  display: flex;
  gap: 7px;
  align-items: center;
  padding: 5px;
  border-radius: 9px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}

.plan a:hover {
  background: #3a3524;
}

.plan [aria-current] {
  padding-right: 10px;
  background: var(--panel);
  color: var(--black);
}

.square {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 2px solid var(--gold);
  border-radius: 50%;
  background: #000;
}

.square :deep(svg) {
  width: 17px;
}

/* Only the current stop shows its name, so that the bar does not cover the street. */
.plan a:not([aria-current]) .name {
  display: none;
}

@media (max-width: 820px) {
  .plan {
    display: none;
  }
}
</style>
