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
  <div class="page-home">
    <section class="hero">
      <h1>Welcome to <span class="accent">NuxtDemo</span></h1>
      <p class="subtitle">A minimal TypeScript demo built with Nuxt 3 & Vue 3.</p>
      <div class="cta-group">
        <NuxtLink to="/services" class="btn btn-primary">View Services</NuxtLink>
        <NuxtLink to="/about" class="btn btn-ghost">About us</NuxtLink>
      </div>
    </section>

    <section class="features">
      <div v-for="feature in features" :key="feature.title" class="feature-card">
        <span class="feature-icon">{{ feature.icon }}</span>
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.description }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 4rem 0 3rem;
}

h1 {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: 1rem;
}

.accent {
  color: #00dc82;
}

.subtitle {
  color: #888;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.cta-group {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.7rem 1.6rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.btn-primary {
  background: #00dc82;
  color: #0f0f0f;
}

.btn-primary:hover {
  background: #00f090;
}

.btn-ghost {
  border: 1px solid #333;
  color: #ccc;
}

.btn-ghost:hover {
  border-color: #00dc82;
  color: #00dc82;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 4rem;
}

.feature-card {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  padding: 1.8rem;
  transition: border-color 0.2s;
}

.feature-card:hover {
  border-color: #00dc82;
}

.feature-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.8rem;
}

h3 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: #fff;
}

p {
  color: #888;
  font-size: 0.9rem;
  line-height: 1.6;
}
</style>
