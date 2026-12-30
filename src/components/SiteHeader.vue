<script setup>
import { computed, ref } from 'vue'
import { currentStop } from '@/state'
import LogoMark from './LogoMark.vue'

const open = ref(false)
const links = [
  ['#a-propos', 'À propos'],
  ['#vitrine', 'Offres'],
  ['#realisations', 'Réalisations'],
  ['#tarifs', 'Tarifs'],
  ['#etapes', 'Étapes'],
  ['#questions', 'Questions'],
]
// The three offers share one link.
const active = computed(() => `#${['boutique', 'sur-mesure'].includes(currentStop.value) ? 'vitrine' : currentStop.value}`)
const mark = (href) => (href === active.value ? 'location' : undefined)
</script>

<template>
  <header class="bar" @keydown.esc="open = false">
    <a class="brand" href="#accueil"><span class="logo"><LogoMark /></span>Gabriel Blaisot</a>
    <button class="toggle" type="button" :aria-expanded="open" aria-controls="menu" @click="open = !open">
      {{ open ? 'Fermer' : 'Menu' }}
    </button>
    <nav id="menu" :class="{ open }" aria-label="Navigation principale">
      <a v-for="[href, name] in links" :key="href" :href="href" :aria-current="mark(href)" @click="open = false">{{ name }}</a>
      <a class="contact" href="#contact" :aria-current="mark('#contact')" @click="open = false">Me contacter</a>
    </nav>
  </header>
</template>

<style scoped>
.bar {
  position: fixed;
  z-index: 5;
  top: 14px;
  right: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  padding: 8px 10px;
  border-radius: 14px;
  background: var(--black);
  color: #fff;
  box-shadow: 0 6px 18px #0003;
  font-size: 16px;
  font-weight: 600;
}

.bar a {
  padding: 9px 13px;
  text-decoration: none;
}

.bar a:hover {
  text-decoration: underline;
}

.bar .brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  padding: 0;
  font-weight: 800;
}

nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bar .contact {
  border-radius: 8px;
  background: #fff;
  color: var(--black);
}

.bar nav [aria-current] {
  text-decoration: underline;
  text-decoration-color: var(--gold);
  text-decoration-thickness: 3px;
  text-underline-offset: 7px;
}

.bar nav .contact[aria-current] {
  background: var(--gold);
  text-decoration: none;
}

.toggle {
  display: none;
}

@media (max-width: 980px) {
  .toggle {
    display: block;
    min-height: 44px;
    padding: 0 16px;
    border: 0;
    border-radius: 8px;
    background: #fff;
    color: var(--black);
    font: 700 16px Figtree, system-ui, sans-serif;
    cursor: pointer;
  }

  nav {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    left: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    padding: 12px;
    border-radius: 14px;
    background: var(--black);
  }

  nav.open {
    display: flex;
  }

  nav a {
    padding: 13px;
  }

  .bar .contact {
    text-align: center;
  }
}
</style>
