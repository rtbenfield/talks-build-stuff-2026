<template>
  <div class="slidev-layout fact">
    <div class="my-auto">
      <slot />
    </div>
    <div v-if="$slots.citation" class="fact-citation">
      <slot name="citation" />
    </div>
  </div>
</template>

<style scoped>
.slidev-layout {
  @apply text-center grid h-full;

  :deep(h1) {
    @apply text-8xl font-700;
  }

  :deep(h1 + p) {
    @apply font-700 text-2xl;
  }

  /* Source line pinned to the bottom center, quiet enough not to compete with the number. */
  .fact-citation {
    @apply absolute inset-x-0 bottom-6 px-24 text-xs opacity-50;

    :deep(p) {
      @apply m-0;
    }
  }
}
</style>
