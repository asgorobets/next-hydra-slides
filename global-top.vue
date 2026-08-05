<script setup>
const darkLayouts = new Set(["intro", "cover", "section", "statement", "end"])
const imageLayouts = new Set(["image", "image-left", "image-right", "full"])
</script>

<template>
  <div
    v-if="!imageLayouts.has($nav.currentLayout)"
    class="deck-brand"
    :class="{ 'deck-brand--dark': darkLayouts.has($nav.currentLayout) }"
  >
    <img
      :src="darkLayouts.has($nav.currentLayout)
        ? '/assets/jakala-mark-on-dark.png'
        : '/assets/jakala-mark-on-light.png'"
      alt="JAKALA"
    >
  </div>
</template>
