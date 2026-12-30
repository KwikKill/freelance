<script setup>
import TextSheet from '@/components/TextSheet.vue'

useSeoMeta({
  title: 'Mentions légales | Gabriel Blaisot',
  description: 'Mentions légales du site de Gabriel Blaisot, développeur web freelance.',
  robots: 'noindex',
})
</script>

<template>
  <TextSheet>
    <h1>Mentions légales</h1>

    <h2>Éditeur du site</h2>
    <p>
      Gabriel Blaisot, entrepreneur individuel (EI)<br>
      13 allée des Bruyères, 35830 Betton, France
    </p>
    <p>
      SIREN : 987 864 162<br>
      SIRET : 987 864 162 00019<br>
      Inscrit au Registre national des entreprises (RNE)
    </p>
    <p>
      E-mail : <a href="mailto:gabriel@blaisot.org">gabriel@blaisot.org</a><br>
      Téléphone : <a href="tel:+33652411416">06 52 41 14 16</a>
    </p>

    <h2>Hébergeur</h2>
    <p>
      Hetzner Online GmbH<br>
      Industriestr. 25, 91710 Gunzenhausen, Allemagne<br>
      Téléphone : +49 9831 505-0<br>
      <a href="https://www.hetzner.com" target="_blank" rel="noopener">www.hetzner.com</a>
    </p>

    <h2>Données personnelles</h2>
    <p>Voir la page <NuxtLink to="/confidentialite">Confidentialité</NuxtLink>.</p>

    <h2>Météo</h2>
    <p>
      La rue suit la météo de Rennes, d'après les données de
      <a href="https://api.met.no" target="_blank" rel="noopener">MET Norway</a>, sous licence
      <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC BY 4.0</a>.
    </p>
  </TextSheet>
</template>
