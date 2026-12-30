<script setup>
import { LOGO_PIECES, toSvgPath } from '@/scene/logo'
</script>

<template>
  <svg viewBox="8 14 100 92" width="36" aria-hidden="true">
    <path v-for="(piece, i) in LOGO_PIECES" :key="i" :fill="piece.color" :d="toSvgPath(piece)" />
  </svg>
</template>
