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
  <div class="page-about">
    <header class="page-header">
      <h1>About <span class="accent">us</span></h1>
      <p>A small team building clean, fast and scalable web products.</p>
    </header>

    <section class="stats-row">
      <div v-for="stat in stats" :key="stat.label" class="stat">
        <span class="stat-value">{{ stat.value }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </section>

    <section class="mission">
      <h2>Our mission</h2>
      <p>
        We believe great software should be fast, accessible and maintainable.
        We combine modern tooling — Nuxt, TypeScript, CI/CD — with a pragmatic
        approach to ship products that last.
      </p>
    </section>

    <section class="team">
      <h2>The team</h2>
      <div class="team-grid">
        <div v-for="member in team" :key="member.name" class="member-card">
          <div class="avatar">{{ member.avatar }}</div>
          <h3>{{ member.name }}</h3>
          <span class="role">{{ member.role }}</span>
        </div>
      </div>
    </section>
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

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 3.5rem;
}

.stat {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 2rem;
  font-weight: 800;
  color: #00dc82;
}

.stat-label {
  font-size: 0.82rem;
  color: #888;
  margin-top: 0.3rem;
  display: block;
}

.mission {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 3rem;
}

h2 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1rem;
}

p {
  color: #888;
  line-height: 1.7;
  font-size: 0.95rem;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.2rem;
  margin-top: 1rem;
}

.member-card {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  padding: 2rem 1.5rem;
  text-align: center;
  transition: border-color 0.2s;
}

.member-card:hover {
  border-color: #00dc82;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #00dc8222;
  color: #00dc82;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  border: 1px solid #00dc8244;
}

h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.3rem;
}

.role {
  font-size: 0.82rem;
  color: #666;
}
</style>
