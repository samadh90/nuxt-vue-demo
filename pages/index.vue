<script setup lang="ts">
definePageMeta({
  title: 'Home',
})

const features: { icon: string; title: string; description: string }[] = [
  { icon: '⚡', title: 'Fast by default', description: 'Server-side rendering and automatic code splitting out of the box.' },
  { icon: '🔷', title: 'Full TypeScript', description: 'End-to-end type safety across pages, components and composables.' },
  { icon: '📦', title: 'Auto-imports', description: 'Components and composables are auto-imported — no boilerplate.' },
]
</script>

<template>
  <div>
    <section class="text-center pt-16 pb-12">
      <h1 class="text-5xl font-extrabold tracking-tight mb-4">
        Welcome to <span class="text-nuxt">NuxtDemo</span>
      </h1>
      <p class="text-neutral-500 text-lg mb-8">A minimal TypeScript demo built with Nuxt 3 &amp; Vue 3.</p>
      <div class="flex gap-4 justify-center">
        <NuxtLink to="/services" class="px-6 py-2.5 rounded-lg text-sm font-semibold bg-nuxt text-[#0f0f0f] hover:bg-nuxt-light transition-colors">View Services</NuxtLink>
        <NuxtLink to="/about" class="px-6 py-2.5 rounded-lg text-sm font-semibold border border-neutral-700 text-neutral-300 hover:border-nuxt hover:text-nuxt transition-colors">About us</NuxtLink>
      </div>
    </section>

    <section class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="bg-neutral-900 border border-neutral-800 rounded-xl p-7 hover:border-nuxt transition-colors"
      >
        <span class="text-3xl block mb-3">{{ feature.icon }}</span>
        <h3 class="text-white font-semibold mb-2">{{ feature.title }}</h3>
        <p class="text-neutral-500 text-sm leading-relaxed">{{ feature.description }}</p>
      </div>
    </section>
  </div>
</template>
