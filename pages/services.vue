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
  <div class="page-services">
    <header class="page-header">
      <h1>Our <span class="accent">Services</span></h1>
      <p>Everything you need to ship great digital products.</p>
    </header>

    <div class="services-grid">
      <article v-for="service in services" :key="service.id" class="service-card">
        <span class="service-icon">{{ service.icon }}</span>
        <h2>{{ service.title }}</h2>
        <p>{{ service.description }}</p>
        <div class="tags">
          <span v-for="tag in service.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 3rem;
}

h1 {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin-bottom: 0.5rem;
}

.accent {
  color: #00dc82;
}

.page-header p {
  color: #888;
  font-size: 1.05rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.service-card {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  padding: 2rem;
  transition: border-color 0.2s;
}

.service-card:hover {
  border-color: #00dc82;
}

.service-icon {
  font-size: 2.2rem;
  display: block;
  margin-bottom: 1rem;
}

h2 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.6rem;
}

p {
  color: #888;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1.2rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: #2a2a2a;
  color: #aaa;
  font-size: 0.78rem;
  padding: 0.25rem 0.65rem;
  border-radius: 100px;
  border: 1px solid #333;
}
</style>
