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
      <h1 class="text-4xl font-extrabold tracking-tight mb-2">Our <span class="text-nuxt">Services</span></h1>
      <p class="text-neutral-500 text-base">Everything you need to ship great digital products.</p>
    </header>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <article
        v-for="service in services"
        :key="service.id"
        class="bg-neutral-900 border border-neutral-800 rounded-xl p-8 hover:border-nuxt transition-colors"
      >
        <span class="text-4xl block mb-4">{{ service.icon }}</span>
        <h2 class="text-white font-bold text-lg mb-2">{{ service.title }}</h2>
        <p class="text-neutral-500 text-sm leading-relaxed mb-5">{{ service.description }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in service.tags"
            :key="tag"
            class="bg-neutral-800 border border-neutral-700 text-neutral-400 text-xs px-3 py-1 rounded-full"
          >{{ tag }}</span>
        </div>
      </article>
    </div>
  </div>
</template>
