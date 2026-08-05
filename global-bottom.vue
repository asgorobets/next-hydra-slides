<script setup>
const imageLayouts = new Set(["image", "image-left", "image-right", "full"])
const customImageSlides = new Set([11, 12, 22, 23, 24, 26])
</script>

<template>
  <footer
    v-if="!imageLayouts.has($nav.currentLayout) && !customImageSlides.has($nav.currentPage)"
    class="deck-footer"
  >
    <span>JAKALA × NEXT HYDRA</span>
    <span>COMPOSABLE COMMERCE</span>
    <span>{{ $nav.currentPage }} / {{ $nav.total }}</span>
  </footer>
</template>
