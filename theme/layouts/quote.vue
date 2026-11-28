<template>
  <div class="slidev-layout quote">
    <div class="my-auto">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.slidev-layout {
  @apply grid h-full;

  :deep(h1 + p) {
    @apply mt-2;
  }
}
</style>
