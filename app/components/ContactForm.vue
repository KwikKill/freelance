<script setup>
import { computed, nextTick, ref } from 'vue'
import { draft, messageSent, projectType } from '@/state'

const ENDPOINT = 'https://formspree.io/f/meogbwkq'
const status = ref('idle') // idle | sending | error
const confirmation = ref(null)

// What the visitor can gather before the answer.
const toPrepare = computed(() => {
  if (draft.sentType === 'custom') return ['Les étapes du travail à simplifier', 'Les outils que vous utilisez déjà', 'Le nombre de personnes concernées']
  const last = draft.sentType === 'ecommerce' ? 'La liste de vos produits, même incomplète' : 'Deux ou trois sites qui vous plaisent'
  return ['Votre logo, si vous en avez un', 'Quelques photos de votre activité', last]
})

async function send(event) {
  const form = event.target
  status.value = 'sending'
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) throw new Error(`Formspree answered ${response.status}`)
    Object.assign(draft, { name: '', message: '', sentType: projectType.value })
    projectType.value = 'vitrine'
    status.value = 'idle'
    messageSent.value = true
    // The form is gone: the keyboard and screen readers continue from the confirmation.
    await nextTick()
    confirmation.value.focus({ preventScroll: true })
    confirmation.value.scrollIntoView({ block: 'start' })
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <div v-if="messageSent" ref="confirmation" class="sent" tabindex="-1">
    <span class="check" aria-hidden="true" />
    <h2>Message envoyé</h2>
    <p>Merci ! Je vous réponds à <b>{{ draft.email }}</b> dans les plus brefs délais.</p>
    <p>En attendant, vous pouvez préparer :</p>
    <ul>
      <li v-for="item in toPrepare" :key="item">{{ item }}</li>
    </ul>
    <div class="next">
      <a class="button" href="#realisations">Voir mes réalisations</a>
      <button class="again" type="button" @click="messageSent = false">Écrire un autre message</button>
    </div>
  </div>
  <slot v-else />
  <form v-if="!messageSent" :action="ENDPOINT" method="POST" @submit.prevent="send">
    <label>Nom<input v-model="draft.name" name="name" autocomplete="name" required></label>
    <label>E-mail<input v-model="draft.email" name="email" type="email" autocomplete="email" required></label>
    <label class="full">Type de projet
      <select v-model="projectType" name="projectType">
        <option value="vitrine">Site vitrine</option>
        <option value="ecommerce">Boutique en ligne</option>
        <option value="custom">Application sur mesure</option>
        <option value="autre">Autre</option>
      </select>
    </label>
    <label class="full">Message<textarea v-model="draft.message" name="message" rows="3" required /></label>
    <!-- Trap for spam robots: Formspree drops the messages that fill this field. -->
    <input class="trap" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="button full" :disabled="status === 'sending'">
      {{ status === 'sending' ? 'Envoi en cours' : 'Me contacter' }}
    </button>
    <div class="full status" role="status">
      <template v-if="status === 'error'">
        L'envoi a échoué. Réessayez, ou écrivez-moi à
        <a href="mailto:gabriel@blaisot.org">gabriel@blaisot.org</a>.
      </template>
    </div>
    <p class="full privacy">
      Vos données servent à vous répondre et passent par Formspree, aux États-Unis.
      <NuxtLink to="/confidentialite">Confidentialité</NuxtLink>
    </p>
  </form>
</template>

<style scoped>
form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 14px;
  margin-top: 16px;
}

.full {
  grid-column: 1 / -1;
}

label {
  font-size: 16px;
  font-weight: 700;
}

input,
select,
textarea {
  display: block;
  width: 100%;
  margin-top: 5px;
  padding: 9px 12px;
  border: 2px solid var(--ink);
  border-radius: 9px;
  background: #fff;
  color: var(--ink);
  font: 17px Figtree, system-ui, sans-serif;
}

form .button {
  margin-top: 4px;
}

input.trap {
  display: none;
}

form p.privacy {
  margin: 0;
  font-size: 15px;
  line-height: 1.4;
}

.sent {
  scroll-margin-top: 154px; /* below the menu, with the awning of the panel */
  outline: 0;
}

.check {
  display: block;
  width: 56px;
  height: 56px;
  margin-bottom: 16px;
  border-radius: 50%;
  background: #2f8052 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cpath d='M8 13.5l3.5 3.5 6.5-7.5' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

.sent b {
  overflow-wrap: anywhere;
}

.next {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  align-items: center;
  margin-top: 20px;
}

.next .button {
  margin: 0;
}

.again {
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: 700 17px Figtree, system-ui, sans-serif;
  text-decoration: underline;
  cursor: pointer;
}

.status:empty {
  margin-top: -10px; /* no gap while there is nothing to say */
}

.status {
  font-weight: 700;
}

@media (max-width: 820px) {
  form {
    grid-template-columns: 1fr;
  }
}
</style>
