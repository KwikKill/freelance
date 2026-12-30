<script setup>
import TextSheet from '@/components/TextSheet.vue'

useSeoMeta({
  title: 'Confidentialité | Gabriel Blaisot',
  description: 'Utilisation des données personnelles sur le site de Gabriel Blaisot, développeur web freelance.',
  robots: 'noindex',
})
</script>

<template>
  <TextSheet>
    <h1>Confidentialité</h1>
    <p>Ce site n'utilise ni cookie ni publicité. Il compte les visites avec Umami, un outil installé sur mon propre serveur.</p>

    <h2>Responsable</h2>
    <p>
      Gabriel Blaisot, entrepreneur individuel (EI)<br>
      E-mail : <a href="mailto:gabriel@blaisot.org">gabriel@blaisot.org</a><br>
      Adresse et téléphone : <NuxtLink to="/mentions-legales">mentions légales</NuxtLink>
    </p>

    <h2>Formulaire de contact</h2>
    <ul>
      <li><b>Données :</b> votre nom, votre e-mail, le type de projet et votre message. Sans elles, je ne peux pas vous répondre.</li>
      <li><b>Utilisation :</b> répondre à votre demande et préparer un devis. Vous ne recevrez pas de publicité.</li>
      <li><b>Base légale :</b> les échanges avant un contrat, à votre demande (article 6.1.b du RGPD).</li>
      <li><b>Destinataires :</b> moi, et Formspree, Inc., le service qui me transmet le formulaire.</li>
      <li><b>Lieu :</b> Formspree traite les données aux États-Unis. Pour l'éviter, écrivez-moi directement par e-mail.</li>
      <li><b>Durée :</b> je supprime les messages au plus tard 3 ans après notre dernier échange. Si nous travaillons ensemble, les factures sont gardées 10 ans, comme la loi l'impose.</li>
    </ul>

    <h2>Statistiques de visite</h2>
    <ul>
      <li><b>Données :</b> les pages vues, l'heure, le site d'où vous venez, votre navigateur, votre système, le type d'appareil, la taille de l'écran, la langue et votre localisation approximative (pays, région, ville).</li>
      <li><b>Adresse IP :</b> elle sert à calculer un identifiant anonyme et la localisation. Umami ne l'enregistre pas.</li>
      <li><b>Utilisation :</b> savoir combien de personnes visitent le site et quelles pages elles lisent.</li>
      <li><b>Base légale :</b> mon intérêt légitime à améliorer le site (article 6.1.f du RGPD).</li>
      <li><b>Destinataires :</b> moi, et l'hébergeur Hetzner. Les statistiques ne sont ni vendues ni partagées.</li>
      <li><b>Durée :</b> elles ne sont pas supprimées automatiquement.</li>
    </ul>

    <h2>Journaux du serveur</h2>
    <ul>
      <li><b>Données :</b> votre adresse IP, votre navigateur, les pages demandées et l'heure.</li>
      <li><b>Utilisation :</b> repérer les pannes et les attaques.</li>
      <li><b>Base légale :</b> mon intérêt légitime à protéger le serveur (article 6.1.f du RGPD).</li>
      <li><b>Destinataires :</b> moi, et l'hébergeur Hetzner, en Allemagne. L'adresse IP d'un attaquant peut être transmise à CrowdSec, un service de sécurité français.</li>
      <li><b>Durée :</b> 30 jours.</li>
    </ul>

    <h2>Vos droits</h2>
    <p>
      Vous pouvez demander à consulter, corriger, supprimer ou récupérer vos données, à en limiter l'utilisation ou
      vous y opposer. Écrivez-moi à <a href="mailto:gabriel@blaisot.org">gabriel@blaisot.org</a>.
    </p>
    <p>
      Vous pouvez aussi <a href="https://www.cnil.fr/fr/adresser-une-plainte" target="_blank" rel="noopener">adresser une plainte à la CNIL</a>.
    </p>

    <p class="date">Mise à jour le 30 décembre 2026</p>
  </TextSheet>
</template>
