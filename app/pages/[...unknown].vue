<script setup>
// Old addresses of the two pages of text, then any unknown address
definePageMeta({
  redirect: ({ path }) => (['/mentions-legales.html', '/confidentialite.html'].includes(path) ? path.replace('.html', '') : '/'),
})
</script>

<template>
  <div />
</template>
