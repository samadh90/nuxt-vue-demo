<template>
  <div>
    <nav class="navbar">
      <div class="nav-brand">
        <NuxtLink to="/">NuxtDemo</NuxtLink>
      </div>
      <ul class="nav-links">
        <li><NuxtLink to="/" exact-active-class="active">Home</NuxtLink></li>
        <li><NuxtLink to="/services" active-class="active">Services</NuxtLink></li>
        <li><NuxtLink to="/about" active-class="active">About</NuxtLink></li>
        <li><NuxtLink to="/tasks" active-class="active">Tasks</NuxtLink></li>
      </ul>
    </nav>

    <main class="main-content">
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
