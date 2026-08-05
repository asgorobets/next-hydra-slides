<script setup>
const darkLayouts = new Set(["intro", "cover", "section", "statement", "end"])
const imageLayouts = new Set(["image", "image-left", "image-right", "full"])
const customImageSlides = new Set([11, 12, 22, 23, 24, 26])
const darkSlides = new Set([22, 23, 24, 26, 31])
</script>

<template>
  <footer
    v-if="!imageLayouts.has($nav.currentLayout) && !customImageSlides.has($nav.currentPage)"
    class="deck-footer"
    :class="{ 'deck-footer--dark': darkLayouts.has($nav.currentLayout) || darkSlides.has($nav.currentPage) }"
  >
    <span>JAKALA × NEXT HYDRA</span>
    <span>COMPOSABLE COMMERCE</span>
    <span>{{ $nav.currentPage }} / {{ $nav.total }}</span>
  </footer>
</template>
