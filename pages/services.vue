<script setup lang="ts">
definePageMeta({
  title: 'Services',
})

interface Service {
  id: number
  icon: string
  title: string
  description: string
  tags: string[]
}

const services: Service[] = [
  {
    id: 1,
    icon: '🎨',
    title: 'UI / UX Design',
    description: 'Crafting intuitive interfaces and seamless user experiences tailored to your audience.',
    tags: ['Figma', 'Prototyping', 'Design System'],
  },
  {
    id: 2,
    icon: '🛠️',
    title: 'Web Development',
    description: 'Building performant web applications with modern stacks — Vue, Nuxt, TypeScript.',
    tags: ['Vue 3', 'Nuxt', 'TypeScript'],
  },
  {
    id: 3,
    icon: '☁️',
    title: 'Cloud & DevOps',
    description: 'Deploy, scale and monitor your apps reliably with CI/CD pipelines and cloud infrastructure.',
    tags: ['Docker', 'CI/CD', 'AWS'],
  },
  {
    id: 4,
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Cross-platform mobile solutions that feel native on iOS and Android.',
    tags: ['React Native', 'Expo', 'PWA'],
  },
]
</script>

<template>
  <div>
    <header class="mb-12">
      <h1 class="mb-2 text-4xl font-extrabold tracking-tight">Our <span class="text-nuxt">Services</span></h1>
      <p class="text-base text-neutral-500">Everything you need to ship great digital products.</p>
    </header>

    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <article
        v-for="service in services"
        :key="service.id"
        class="rounded-xl border border-neutral-800 bg-neutral-900 p-8 transition-colors hover:border-nuxt"
      >
        <span class="mb-4 block text-4xl">{{ service.icon }}</span>
        <h2 class="mb-2 text-lg font-bold text-white">{{ service.title }}</h2>
        <p class="mb-5 text-sm leading-relaxed text-neutral-500">{{ service.description }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in service.tags"
            :key="tag"
            class="rounded-full border border-neutral-700 bg-neutral-800 px-3 py-1 text-xs text-neutral-400"
            >{{ tag }}</span
          >
        </div>
      </article>
    </div>
  </div>
</template>
