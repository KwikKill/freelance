<script setup>
import ContactForm from '@/components/ContactForm.vue'
import OfferPrice from '@/components/OfferPrice.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import StreetStop from '@/components/StreetStop.vue'
import StreetView from '@/components/StreetView.vue'
import esport from '@/assets/projects/esportrecrutement.webp'
import insalan from '@/assets/projects/insalan.webp'
import rankup from '@/assets/projects/rankup.webp'
import { insideShop } from '@/state'

const projects = [
  { name: 'EsportRecrutement.fr', image: esport, link: 'https://esportrecrutement.fr', text: 'Site client. Plateforme de recrutement esport : annonces, annuaire, blog, paiement et administration.' },
  { name: 'Insalan.fr', image: insalan, link: 'https://insalan.fr', text: 'Site d\'une association étudiante. Refonte complète, en tant que responsable du développement.' },
  { name: 'RankUp', image: rankup, link: 'https://rankup.somi.blaisot.org/', text: 'Site et bot Discord de statistiques League of Legends, plus de 600 utilisateurs.' },
]

const offers = [
  ['Adapté aux téléphones', 'Oui', 'Oui', 'Oui'],
  ['Référencement', 'Oui', 'Oui', 'Selon projet'],
  ['Catalogue et stocks', 'Non', 'Oui', 'Selon projet'],
  ['Paiement en ligne', 'Non', 'Oui', 'Selon projet'],
  ['Espace client', 'Non', 'En option', 'Selon projet'],
  ['Formation', 'En option', 'Oui', 'Oui'],
]

// Durations for a simple site. The first question below gives the total.
const steps = [
  ['On en parle', '30 minutes', 'Vous m\'expliquez votre activité et ce que le site doit faire.'],
  ['Devis', 'sous 3 jours', 'Un prix fixe et la liste de ce qui est compris.'],
  ['Maquette', '1 semaine', 'Vous voyez le site avant le développement et vous demandez vos changements.'],
  ['Développement', '2 semaines', 'Vous suivez l\'avancement sur une adresse privée.'],
  ['Mise en ligne', '1 jour', 'Je m\'occupe du nom de domaine et de l\'hébergement, que vous payez à part.'],
]

const questions = [
  ['Combien de temps ça prend ?', 'Comptez 3 à 5 semaines pour un site vitrine et 6 à 10 semaines pour une boutique en ligne, une fois vos textes et vos photos reçus. Je vous donne un calendrier avec le devis, et je m\'y tiens.'],
  ['Est-ce que je pourrai modifier mon site ?', 'Oui. On décide ensemble de ce que vous voulez gérer seul, et je vous montre comment faire.'],
  ['Et si je n\'y connais rien ?', 'C\'est le cas de la plupart des gens, et c\'est mon métier. Je vous explique sans jargon.'],
]
</script>

<template>
  <SiteHeader />
  <!-- The street has one building per stop, in the same order: see scene/street.js. -->
  <main :class="{ away: insideShop }">
    <StreetStop id="accueil" label="Accueil" color="#d93a2b">
      <h1>Soyez visible sur internet</h1>
      <p>Gabriel Blaisot, développeur web freelance à Rennes. Je crée des sites vitrines, des boutiques en ligne et des applications sur mesure.</p>
      <a class="button" href="#contact">Me contacter</a>
      <a class="secondary" href="#vitrine">Voir les offres</a>
    </StreetStop>

    <StreetStop id="a-propos" label="À propos" color="#c9702b">
      <h2>À propos</h2>
      <p>Diplômé de l'INSA Rennes, je suis ingénieur logiciel et développeur web freelance depuis juin 2025.</p>
      <p>Je travaille sur vos projets : maquette, développement, mise en ligne et suivi.</p>
      <p><a class="strong" href="https://gabriel.blaisot.org/CV-Gabriel-Blaisot.pdf" target="_blank" rel="noopener">Télécharger mon CV</a></p>
    </StreetStop>

    <StreetStop id="vitrine" label="Site vitrine" short="Vitrine" color="#c2457c">
      <h2>Site vitrine</h2>
      <p>Pour un commerce, un artisan ou une association qui veut être trouvé en ligne.</p>
      <ul>
        <li>Horaires, adresse et plan d'accès</li>
        <li>Présentation de vos produits ou services, avec photos</li>
        <li>Adapté aux téléphones</li>
        <li>Référencement sur Google</li>
      </ul>
      <OfferPrice price="Dès 500&nbsp;€" type="vitrine" />
    </StreetStop>

    <StreetStop id="boutique" label="Boutique en ligne" short="Boutique" color="#2f8052">
      <h2>Boutique en ligne</h2>
      <p>Pour vendre vos produits sur internet, en livraison ou en retrait sur place.</p>
      <ul>
        <li>Catalogue de produits</li>
        <li>Paiement sécurisé par carte</li>
        <li>Gestion des stocks et des commandes</li>
        <li>Formation à la prise en main</li>
      </ul>
      <OfferPrice price="Dès 1000&nbsp;€" type="ecommerce" />
    </StreetStop>

    <StreetStop id="sur-mesure" label="Application sur mesure" short="Sur mesure" color="#2b62b8">
      <h2>Application sur mesure</h2>
      <p>Pour un besoin que les outils existants ne couvrent pas.</p>
      <ul>
        <li>Réservation, espace client, outil interne</li>
        <li>Interface conçue pour vos utilisateurs</li>
        <li>Connexion à vos outils actuels</li>
        <li>Support technique</li>
      </ul>
      <OfferPrice price="Sur devis" type="custom" />
    </StreetStop>

    <StreetStop id="realisations" label="Réalisations" color="#8a3d74" wide>
      <h2>Mes réalisations</h2>
      <div class="projects">
        <a v-for="project in projects" :key="project.name" :href="project.link" target="_blank" rel="noopener">
          <img :src="project.image" alt="" width="120" height="80">
          <span><b>{{ project.name }}</b>{{ project.text }}</span>
        </a>
      </div>
      <a class="button" href="https://gabriel.blaisot.org/?lang=fr&version=cyberpunk&theme=default#projects" target="_blank" rel="noopener">Voir mes projets personnels</a>
    </StreetStop>

    <StreetStop id="tarifs" label="Récapitulatif des offres" short="Tarifs" color="#d93a2b" wide>
      <h2>Récapitulatif des offres</h2>
      <table>
        <thead>
          <tr>
            <td />
            <th scope="col">Vitrine <span>dès <b>500&nbsp;€</b></span></th>
            <th scope="col">Boutique <span>dès <b>1000&nbsp;€</b></span></th>
            <th scope="col">Sur mesure <span>sur <b>devis</b></span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[name, ...values] in offers" :key="name">
            <th scope="row">{{ name }}</th>
            <td v-for="(value, i) in values" :key="i">
              <span v-if="value === 'Oui'" class="mark yes" role="img" aria-label="Oui" />
              <span v-else-if="value === 'Non'" class="mark no" role="img" aria-label="Non" />
              <template v-else>{{ value }}</template>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="quote">
        <a class="button" href="#contact">Demander un devis gratuit</a>
      </div>
    </StreetStop>

    <StreetStop id="etapes" label="Les étapes du projet" short="Étapes" color="#b8791c">
      <h2>Les étapes du projet</h2>
      <p>Durées pour un site vitrine.</p>
      <ol class="steps">
        <li v-for="[name, duration, text] in steps" :key="name">
          <b>{{ name }}</b> <span>{{ duration }}</span>
          <p>{{ text }}</p>
        </li>
      </ol>
    </StreetStop>

    <StreetStop id="questions" label="Questions fréquentes" short="Questions" color="#4a3f86">
      <h2>Questions fréquentes</h2>
      <div class="questions">
        <details v-for="([question, answer], i) in questions" :key="question" :open="i === 0">
          <summary>{{ question }}</summary>
          <p>{{ answer }}</p>
        </details>
      </div>
    </StreetStop>

    <StreetStop id="contact" label="Contact" color="#1f3f95">
      <ContactForm>
        <h2>Contact</h2>
        <p>Décrivez votre projet en quelques lignes et je vous recontacterai dans les plus brefs délais.</p>
        <p>
          Vous pouvez aussi m'écrire à <a class="strong" href="mailto:gabriel@blaisot.org">gabriel@blaisot.org</a> ou sur
          <a href="https://www.linkedin.com/in/gabriel-blaisot-a89480233/" target="_blank" rel="noopener">LinkedIn</a>.
        </p>
      </ContactForm>
    </StreetStop>
  </main>
  <footer :class="{ away: insideShop }">
    <b>© {{ new Date().getFullYear() }} Gabriel Blaisot, développeur web à Rennes</b>
    <a href="mailto:gabriel@blaisot.org">gabriel@blaisot.org</a>
    <a href="https://www.linkedin.com/in/gabriel-blaisot-a89480233/" target="_blank" rel="noopener">LinkedIn</a>
    <NuxtLink to="/mentions-legales">Mentions légales</NuxtLink>
    <NuxtLink to="/confidentialite">Confidentialité</NuxtLink>
    <a class="github" href="https://github.com/KwikKill" target="_blank" rel="noopener">Code sur GitHub</a>
  </footer>
  <StreetView />
</template>

<style scoped>
main {
  position: relative;
  z-index: 2;
  pointer-events: none;
  transition: opacity 0.25s, visibility 0.25s;
}

.away {
  visibility: hidden;
  opacity: 0;
}

.secondary {
  margin-left: 18px;
  font-weight: 700;
}

.strong {
  font-weight: 800;
}

.projects,
.questions {
  margin-top: 16px;
}

.projects a {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 14px;
  align-items: center;
  padding: 12px 0;
  border-top: 2px solid var(--line);
  font-size: 17px;
  line-height: 1.45;
  text-decoration: none;
}

.projects img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: top;
  border: 2px solid var(--black);
  border-radius: 8px;
}

.projects b {
  display: block;
  font-size: 19px;
}

.projects a:hover b {
  text-decoration: underline;
}

.steps {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}

.steps li {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0 12px;
  padding: 0 0 14px 48px;
  border: 0;
  counter-increment: step;
}

.steps li:last-child {
  padding-bottom: 0;
}

.steps li::before {
  content: counter(step);
  position: absolute;
  z-index: 1;
  top: 0;
  left: 0;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--black);
  color: #fff;
  font: 400 15px/1 var(--title);
}

/* Line between two numbers */
.steps li:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 14px;
  width: 4px;
  background: #b8791c;
}

.steps b {
  font-size: 19px;
}

.steps span {
  font-weight: 700;
}

.steps li p {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 17px;
  line-height: 1.4;
}

table {
  width: 100%;
  margin-top: 16px;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 17px;
  line-height: 1.35;
}

th,
td {
  padding: 9px 6px;
  border-top: 2px solid var(--line);
  text-align: center;
}

thead th,
thead td {
  border: 0;
  font-size: 18px;
  font-weight: 800;
  vertical-align: bottom;
}

thead span {
  display: block;
  font-size: 15px;
  font-weight: 600;
}

thead b {
  display: block;
  font: 400 21px/1.15 var(--title);
  white-space: nowrap;
}

/* Frame around the shop offer */
tr > :nth-child(3) {
  border-right: 3px solid #2f8052;
  border-left: 3px solid #2f8052;
  background: #e3f1e7;
}

thead tr > :nth-child(3) {
  border-top: 3px solid #2f8052;
  border-radius: 12px 12px 0 0;
}

tbody tr:last-child > :nth-child(3) {
  border-bottom: 3px solid #2f8052;
  border-radius: 0 0 12px 12px;
}

tbody th {
  padding-left: 0;
  font-weight: 600;
  text-align: left;
}

.mark {
  display: inline-block;
  vertical-align: middle;
}

.yes {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #2f8052 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cpath d='M7 13.5l4 4 8-9' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

.no {
  width: 16px;
  height: 3px;
  border-radius: 2px;
  background: #857c68;
}

.quote {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
  align-items: center;
  margin-top: 18px;
}

.quote .button {
  margin: 0;
}

.quote p {
  flex: 1 1 190px;
  margin: 0;
  font-size: 15px;
  line-height: 1.35;
}

details {
  border-top: 2px solid var(--line);
}

summary {
  padding: 12px 0;
  font-weight: 800;
  cursor: pointer;
}

.questions p {
  margin: 0 0 14px;
}

footer {
  position: relative;
  z-index: 4; /* over the plan of the street */
  display: flex;
  flex-wrap: wrap;
  gap: 10px 32px;
  padding: 26px max(4vw, 16px);
  background: var(--black);
  color: #fff;
  font-size: 16px;
}

/* For companies, not for shop owners: kept discreet. */
.github {
  color: #c9c3b2;
  font-size: 15px;
  text-decoration: none;
}

.github:hover {
  text-decoration: underline;
}

@media (max-width: 1100px) {
  table,
  thead th {
    font-size: 15px;
  }

  th,
  td {
    padding: 3px 4px;
  }
}

@media (max-width: 820px) {
  .projects a {
    grid-template-columns: 92px 1fr;
  }

  table,
  thead th {
    font-size: 15px;
  }

  thead b {
    font-size: 16px;
  }

  th,
  td {
    padding: 8px 4px;
  }
}
</style>
