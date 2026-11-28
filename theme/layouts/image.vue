<script setup lang="ts">
import { handleBackground } from '@slidev/client'
import { computed } from 'vue'

// Mirrors Slidev's built-in `image` layout. The added `image` class lets the
// theme drop the corner brand stripe, which would sit on top of the image.
const props = defineProps({
  image: {
    type: String,
  },
  backgroundSize: {
    type: String,
    default: 'cover',
  },
})

const style = computed(() => handleBackground(props.image, false, props.backgroundSize))
</script>

<template>
  <div class="slidev-layout image w-full h-full" :style="style">
    <slot />
  </div>
</template>
