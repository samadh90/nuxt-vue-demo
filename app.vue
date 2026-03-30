<script setup lang="ts">
const api = useApi()
const { data: contacts, refresh: refreshContacts } = await api.get<{ read: boolean }[]>('/api/contacts')
const { data: tasks, refresh: refreshTasks } = await api.get<{ done: boolean }[]>('/api/tasks')
const unreadCount = computed(() => contacts.value?.filter((c) => !c.read).length ?? 0)
const undoneCount = computed(() => tasks.value?.filter((t) => !t.done).length ?? 0)

// Refresh when navigating back to keep badges up to date
const route = useRoute()
watch(
  () => route.path,
  () => {
    refreshContacts()
    refreshTasks()
  },
)
</script>

<template>
  <div class="min-h-screen bg-[#0f0f0f] font-sans text-neutral-200">
    <nav
      class="sticky top-0 z-50 flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-8 py-4"
    >
      <NuxtLink to="/" class="text-xl font-bold tracking-tight text-nuxt">NuxtDemo</NuxtLink>
      <ul class="flex list-none gap-8">
        <li>
          <NuxtLink
            to="/"
            exact-active-class="!text-nuxt"
            class="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
            >Home</NuxtLink
          >
        </li>
        <li>
          <NuxtLink
            to="/services"
            active-class="!text-nuxt"
            class="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
            >Services</NuxtLink
          >
        </li>

        <li>
          <NuxtLink
            to="/contact"
            active-class="!text-nuxt"
            class="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
            >Contact</NuxtLink
          >
        </li>
        <li>
          <NuxtLink
            to="/notifications"
            active-class="!text-nuxt"
            class="relative inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Messages
            <span
              v-if="unreadCount > 0"
              class="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white"
              >{{ unreadCount }}</span
            >
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/tasks"
            active-class="!text-nuxt"
            class="relative inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Tasks
            <span
              v-if="undoneCount > 0"
              class="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white"
              >{{ undoneCount }}</span
            >
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/about"
            active-class="!text-nuxt"
            class="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
            >About</NuxtLink
          >
        </li>
      </ul>
    </nav>

    <main class="mx-auto max-w-5xl px-8 py-12">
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
