<template>
  <div class="slidev-layout intro">
    <div class="my-auto">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.slidev-layout {
  @apply h-full grid;

  :deep(h1) {
    @apply text-6xl leading-20;
  }
}
</style>
