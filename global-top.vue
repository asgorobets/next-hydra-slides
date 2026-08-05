<script setup>
const darkLayouts = new Set(["intro", "cover", "section", "statement", "end"])
const imageLayouts = new Set(["image", "image-left", "image-right", "full"])
const darkSlides = new Set([22, 23, 24, 26, 31])
</script>

<template>
  <div
    v-if="!imageLayouts.has($nav.currentLayout)"
    class="deck-brand"
    :class="{ 'deck-brand--dark': darkLayouts.has($nav.currentLayout) || darkSlides.has($nav.currentPage) }"
  >
    <img
      :src="darkLayouts.has($nav.currentLayout) || darkSlides.has($nav.currentPage)
        ? '/assets/jakala-mark-on-dark.png'
        : '/assets/jakala-mark-on-light.png'"
      alt="JAKALA"
    >
  </div>
</template>
