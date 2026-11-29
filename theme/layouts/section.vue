<template>
  <div class="slidev-layout section w-full h-full grid">
    <div class="my-auto text-center">
      <slot />
      <div class="bg-brand-stripes mx-auto mt-6 h-1.5 w-32 rounded-full" />
    </div>
  </div>
</template>

<style scoped>
.slidev-layout {
  :deep(h1) {
    @apply text-6xl font-500 leading-20;
  }
}
</style>
