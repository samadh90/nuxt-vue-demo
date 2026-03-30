<script setup lang="ts">
definePageMeta({
  title: 'Home',
})

const features: { icon: string; title: string; description: string }[] = [
  {
    icon: '⚡',
    title: 'Fast by default',
    description: 'Server-side rendering and automatic code splitting out of the box.',
  },
  {
    icon: '🔷',
    title: 'Full TypeScript',
    description: 'End-to-end type safety across pages, components and composables.',
  },
  {
    icon: '📦',
    title: 'Auto-imports',
    description: 'Components and composables are auto-imported — no boilerplate.',
  },
]
</script>

<template>
  <div>
    <section class="pb-12 pt-16 text-center">
      <h1 class="mb-4 text-5xl font-extrabold tracking-tight">Welcome to <span class="text-nuxt">NuxtDemo</span></h1>
      <p class="mb-8 text-lg text-neutral-500">A minimal TypeScript demo built with Nuxt 3 &amp; Vue 3.</p>
      <div class="flex justify-center gap-4">
        <NuxtLink
          to="/services"
          class="rounded-lg bg-nuxt px-6 py-2.5 text-sm font-semibold text-[#0f0f0f] transition-colors hover:bg-nuxt-light"
          >View Services</NuxtLink
        >
        <NuxtLink
          to="/about"
          class="rounded-lg border border-neutral-700 px-6 py-2.5 text-sm font-semibold text-neutral-300 transition-colors hover:border-nuxt hover:text-nuxt"
          >About us</NuxtLink
        >
      </div>
    </section>

    <section class="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="rounded-xl border border-neutral-800 bg-neutral-900 p-7 transition-colors hover:border-nuxt"
      >
        <span class="mb-3 block text-3xl">{{ feature.icon }}</span>
        <h3 class="mb-2 font-semibold text-white">{{ feature.title }}</h3>
        <p class="text-sm leading-relaxed text-neutral-500">{{ feature.description }}</p>
      </div>
    </section>
  </div>
</template>
