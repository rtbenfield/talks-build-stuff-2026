<script setup lang="ts">
/**
 * Speaker introduction. Frontmatter drives the identity fields so the layout
 * stays reusable across decks; the default slot carries anything extra
 * (social handles, QR codes, links) below the title line.
 */
defineProps({
  name: {
    type: String,
    default: '',
  },
  role: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: undefined,
  },
  imageAlt: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="slidev-layout about-me h-full grid grid-cols-2 items-center p-2xl">
    <section class="h-full flex justify-center flex-col">
      <h1 v-if="name" class="text-2xl">{{ name }}</h1>

      <h3 class="flex items-center gap-2 mb-4">
        <span v-if="role">{{ role }} @</span>
        <img alt="Prisma" class="h-8 dark:hidden" src="/prisma/brand-light.svg" />
        <img alt="Prisma" class="h-8 hidden dark:block" src="/prisma/brand-dark.svg" />
      </h3>

      <slot />
    </section>

    <section v-if="image">
      <img :alt="imageAlt" class="about-me-avatar aspect-square object-cover rounded-full align-middle" :src="image" />
    </section>
  </div>
</template>
