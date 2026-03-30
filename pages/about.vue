<script setup lang="ts">
definePageMeta({
  title: 'About',
})

interface TeamMember {
  name: string
  role: string
  avatar: string
}

const team: TeamMember[] = [
  { name: 'Alice Martin', role: 'Co-founder & CEO', avatar: 'AM' },
  { name: 'Bob Nguyen', role: 'Lead Engineer', avatar: 'BN' },
  { name: 'Clara Dubois', role: 'UX Designer', avatar: 'CD' },
]

const stats: { value: string; label: string }[] = [
  { value: '3+', label: 'Years of experience' },
  { value: '40+', label: 'Projects delivered' },
  { value: '12', label: 'Happy clients' },
  { value: '3', label: 'Team members' },
]
</script>

<template>
  <div>
    <header class="mb-12">
      <h1 class="text-4xl font-extrabold tracking-tight mb-2">About <span class="text-nuxt">us</span></h1>
      <p class="text-neutral-500 text-base">A small team building clean, fast and scalable web products.</p>
    </header>

    <section class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center"
      >
        <span class="block text-3xl font-extrabold text-nuxt">{{ stat.value }}</span>
        <span class="block text-xs text-neutral-500 mt-1">{{ stat.label }}</span>
      </div>
    </section>

    <section class="bg-neutral-900 border border-neutral-800 rounded-xl p-8 mb-12">
      <h2 class="text-lg font-bold text-white mb-3">Our mission</h2>
      <p class="text-neutral-500 leading-relaxed text-sm">
        We believe great software should be fast, accessible and maintainable.
        We combine modern tooling — Nuxt, TypeScript, CI/CD — with a pragmatic
        approach to ship products that last.
      </p>
    </section>

    <section>
      <h2 class="text-lg font-bold text-white mb-4">The team</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div
          v-for="member in team"
          :key="member.name"
          class="bg-neutral-900 border border-neutral-800 rounded-xl p-8 text-center hover:border-nuxt transition-colors"
        >
          <div class="w-14 h-14 rounded-full bg-nuxt/10 border border-nuxt/30 text-nuxt font-bold flex items-center justify-center mx-auto mb-4">
            {{ member.avatar }}
          </div>
          <h3 class="text-white font-semibold text-sm mb-1">{{ member.name }}</h3>
          <span class="text-neutral-600 text-xs">{{ member.role }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
