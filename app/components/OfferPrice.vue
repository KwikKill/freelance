<script setup>
import { projectType } from '@/state'

// Price tag of an offer. The button opens the contact form with this offer selected.
defineProps({
  price: { type: String, required: true },
  type: { type: String, required: true }, // value in the contact form
})
</script>

<template>
  <div class="offer">
    <p class="tag">{{ price }}</p>
    <a class="button" href="#contact" @click="projectType = type">Demander ce devis</a>
  </div>
</template>

<style scoped>
.offer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 18px;
}

.offer .tag {
  position: relative;
  margin: 0;
  padding: 12px 20px 12px 44px;
  border: 3px solid var(--black);
  border-radius: 8px 14px 14px 8px;
  background: #fff;
  font: 400 26px/1.1 var(--title);
  white-space: nowrap;
}

/* Hole of the tag */
.tag::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 14px;
  width: 16px;
  height: 16px;
  margin-top: -8px;
  border: 3px solid var(--black);
  border-radius: 50%;
  background: var(--stripe);
}

.offer .button {
  margin: 0;
}

@media (max-width: 820px) {
  .offer {
    gap: 8px;
  }

  .offer .tag {
    padding: 13px 10px 13px 30px;
    font-size: 16px;
  }

  .tag::before {
    left: 9px;
    width: 14px;
    height: 14px;
    margin-top: -7px;
  }

  .offer .button {
    flex: 1;
    min-height: 48px;
    padding: 0 10px;
    font-size: 15px;
    white-space: nowrap;
  }
}
</style>
