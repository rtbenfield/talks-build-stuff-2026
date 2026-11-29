<template>
  <div class="slidev-layout statement">
    <div class="my-auto">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.slidev-layout {
  @apply text-center grid h-full;

  :deep(h1) {
    @apply text-6xl font-700;
  }
}
</style>
