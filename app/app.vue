<script setup>
import titleFont from '@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2?url'
import textFont from '@fontsource/figtree/files/figtree-latin-400-normal.woff2?url'

// Loaded with the page, so that the first text is not shown in another font
useHead({
  link: [titleFont, textFont].map((href) => ({ rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: 'anonymous' })),
})
</script>

<template>
  <NuxtPage />
</template>
