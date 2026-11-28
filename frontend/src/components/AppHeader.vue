<script setup>
import { ref } from 'vue';

// On small screens the links are hidden behind a menu button
const menuOpen = ref(false);
</script>

<template>
  <header class="app-header">
    <div class="container bar">
      <RouterLink to="/" class="brand">Student Management System</RouterLink>

      <button class="menu-toggle" type="button" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
        Menu
      </button>

      <nav :class="{ open: menuOpen }" aria-label="Main navigation" @click="menuOpen = false">
        <RouterLink to="/" class="nav-link">Dashboard</RouterLink>
        <RouterLink to="/students" class="nav-link">Students</RouterLink>
        <RouterLink to="/courses" class="nav-link">Courses</RouterLink>
        <RouterLink to="/enrollments" class="nav-link">Enrollments</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: #fff;
  border-bottom: 3px solid var(--red);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  min-height: 64px;
}

.brand {
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--ink);
  text-decoration: none;
}

nav {
  display: flex;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.55rem 0.9rem;
  border-radius: var(--radius-sm);
  color: var(--ink-2);
  font-weight: 600;
  text-decoration: none;
}

.nav-link:hover {
  background: #f1f2f5;
}

/* router-link-exact-active is added by Vue Router to the link for the current page */
.nav-link.router-link-exact-active {
  background: var(--red-soft);
  color: var(--red-dark);
}

.menu-toggle {
  display: none;
}

@media (max-width: 700px) {
  .menu-toggle {
    display: block;
    min-height: 44px;
    padding: 0 1rem;
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: #fff;
    cursor: pointer;
  }

  nav {
    display: none;
    width: 100%;
    flex-direction: column;
    padding-bottom: 0.75rem;
  }

  nav.open {
    display: flex;
  }
}
</style>
