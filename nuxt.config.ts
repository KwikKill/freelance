const description = 'Gabriel Blaisot, développeur web freelance à Rennes. Sites vitrines, boutiques en ligne et applications sur mesure pour les commerces, artisans et associations. Devis gratuit.'
const title = 'Gabriel Blaisot | Développeur web freelance à Rennes'

// `nuxt generate` writes one HTML file per page, served by Caddy: see Caddyfile.site
export default defineNuxtConfig({
  compatibilityDate: '2026-12-30',
  telemetry: false,
  css: [
    '@fontsource/dela-gothic-one/latin-400.css',
    '@fontsource/figtree/latin-400.css',
    '@fontsource/figtree/latin-600.css',
    '@fontsource/figtree/latin-700.css',
    '@fontsource/figtree/latin-800.css',
    '@/assets/main.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title,
      meta: [
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: 'https://freelance.somi.blaisot.org/' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://freelance.somi.blaisot.org/og.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#14120d' },
        { name: 'google-site-verification', content: '0N3KiBJueVNiIVXQ5JOPdmZ9-83xFFU8vGkdaLqvyL8' },
      ],
      link: [{ rel: 'icon', href: '/icon.svg' }],
      script: [
        {
          // Weather of the street, known before the first paint so that the page opens in the right colours:
          // snow all December. Rain needs the forecast, read later in app/weather.js.
          // To preview one, add ?meteo=neige, ?meteo=pluie or ?meteo=soleil to the address.
          tagPriority: 'critical',
          innerHTML: `{
  const preview = { neige: 'snow', pluie: 'rain', soleil: 'clear' }[new URLSearchParams(location.search).get('meteo')]
  const weather = preview || (new Date().getMonth() === 11 && 'snow')
  if (weather) document.documentElement.dataset.weather = weather
}`,
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Gabriel Blaisot',
            url: 'https://gabriel.blaisot.org',
            sameAs: ['https://github.com/KwikKill', 'https://www.linkedin.com/in/gabriel-blaisot-a89480233/'],
            jobTitle: 'Développeur web freelance',
            alumniOf: { '@type': 'EducationalOrganization', name: 'INSA Rennes' },
            description,
            image: 'https://gabriel.blaisot.org/icon.svg',
          }),
        },
      ],
    },
  },
  // Visits are only counted on the real site.
  $production: {
    app: {
      head: {
        script: [{ src: 'https://um.somi.blaisot.org/script.js', defer: true, 'data-website-id': 'cee03987-a8f9-4111-b2fc-fa79174a329a' }],
      },
    },
  },
})
