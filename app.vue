<template>
  <div class="min-h-screen bg-[#0f0f0f] text-neutral-200 font-sans">
    <nav class="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-neutral-900 border-b border-neutral-800">
      <NuxtLink to="/" class="text-xl font-bold text-nuxt tracking-tight">NuxtDemo</NuxtLink>
      <ul class="flex gap-8 list-none">
        <li><NuxtLink to="/" exact-active-class="!text-nuxt" class="text-neutral-400 hover:text-neutral-100 text-sm transition-colors">Home</NuxtLink></li>
        <li><NuxtLink to="/services" active-class="!text-nuxt" class="text-neutral-400 hover:text-neutral-100 text-sm transition-colors">Services</NuxtLink></li>
        <li><NuxtLink to="/about" active-class="!text-nuxt" class="text-neutral-400 hover:text-neutral-100 text-sm transition-colors">About</NuxtLink></li>
        <li><NuxtLink to="/tasks" active-class="!text-nuxt" class="text-neutral-400 hover:text-neutral-100 text-sm transition-colors">Tasks</NuxtLink></li>
      </ul>
    </nav>

    <main class="max-w-5xl mx-auto px-8 py-12">
      <NuxtPage />
    </main>
  </div>
</template>


<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #0f0f0f;
  color: #e5e5e5;
  min-height: 100vh;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #1a1a1a;
  border-bottom: 1px solid #2a2a2a;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-brand a {
  font-size: 1.4rem;
  font-weight: 700;
  color: #00dc82;
  text-decoration: none;
  letter-spacing: -0.5px;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  color: #aaa;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.2s;
}

.nav-links a:hover,
.nav-links a.active {
  color: #00dc82;
}

.main-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem 2rem;
}
</style>
