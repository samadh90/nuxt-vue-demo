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
      <h1 class="mb-2 text-4xl font-extrabold tracking-tight">About <span class="text-nuxt">us</span></h1>
      <p class="text-base text-neutral-500">A small team building clean, fast and scalable web products.</p>
    </header>

    <section class="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="rounded-xl border border-neutral-800 bg-neutral-900 p-6 text-center"
      >
        <span class="block text-3xl font-extrabold text-nuxt">{{ stat.value }}</span>
        <span class="mt-1 block text-xs text-neutral-500">{{ stat.label }}</span>
      </div>
    </section>

    <section class="mb-12 rounded-xl border border-neutral-800 bg-neutral-900 p-8">
      <h2 class="mb-3 text-lg font-bold text-white">Our mission</h2>
      <p class="text-sm leading-relaxed text-neutral-500">
        We believe great software should be fast, accessible and maintainable. We combine modern tooling — Nuxt,
        TypeScript, CI/CD — with a pragmatic approach to ship products that last.
      </p>
    </section>

    <section>
      <h2 class="mb-4 text-lg font-bold text-white">The team</h2>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div
          v-for="member in team"
          :key="member.name"
          class="rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center transition-colors hover:border-nuxt"
        >
          <div
            class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-nuxt/30 bg-nuxt/10 font-bold text-nuxt"
          >
            {{ member.avatar }}
          </div>
          <h3 class="mb-1 text-sm font-semibold text-white">{{ member.name }}</h3>
          <span class="text-xs text-neutral-600">{{ member.role }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
