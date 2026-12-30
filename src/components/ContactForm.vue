<script setup>
import { ref } from 'vue'

const ENDPOINT = 'https://formspree.io/f/meogbwkq'
const status = ref('idle') // idle | sending | sent | error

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
    form.reset()
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <form :action="ENDPOINT" method="POST" @submit.prevent="send">
    <label>Nom<input name="name" autocomplete="name" required></label>
    <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
    <label class="full">Type de projet
      <select name="projectType">
        <option value="vitrine">Site vitrine</option>
        <option value="ecommerce">Boutique en ligne</option>
        <option value="custom">Application sur mesure</option>
        <option value="autre">Autre</option>
      </select>
    </label>
    <label class="full">Message<textarea name="message" rows="3" required /></label>
    <button class="button full" :disabled="status === 'sending'">
      {{ status === 'sending' ? 'Envoi en cours' : 'Me contacter' }}
    </button>
    <div class="full status" role="status">
      <template v-if="status === 'sent'">Message envoyé. Surveillez vos mails !</template>
      <template v-else-if="status === 'error'">
        L'envoi a échoué. Réessayez, ou écrivez-moi sur
        <a href="https://www.linkedin.com/in/gabriel-blaisot-a89480233/" target="_blank" rel="noopener">LinkedIn</a>.
      </template>
    </div>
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

.button {
  margin-top: 4px;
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
