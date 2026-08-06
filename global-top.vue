<script setup>
import markOnDark from "./assets/jakala-mark-on-dark.png"
import markOnLight from "./assets/jakala-mark-on-light.png"

const darkLayouts = new Set(["intro", "cover", "section", "statement", "end"])
const imageLayouts = new Set(["image", "image-left", "image-right", "full"])
const darkSlides = new Set([17, 18, 19, 29, 42])
</script>

<template>
  <div
    v-if="!imageLayouts.has($nav.currentLayout)"
    class="deck-brand"
    :class="{ 'deck-brand--dark': darkLayouts.has($nav.currentLayout) || darkSlides.has($nav.currentPage) }"
  >
    <img
      :src="darkLayouts.has($nav.currentLayout) || darkSlides.has($nav.currentPage)
        ? markOnDark
        : markOnLight"
      alt="JAKALA"
    >
  </div>
</template>
