<script setup>
import AppHeader from '@/components/AppHeader.vue';
import ToastMessages from '@/components/ToastMessages.vue';
</script>

<template>
  <AppHeader />
  <main class="container">
    <RouterView />
  </main>
  <footer class="site-footer">
    <div class="container">CIS 3339 Homework 1 - Student Management System</div>
  </footer>
  <ToastMessages />
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--line);
  padding: 1.25rem 0;
  font-size: 0.85rem;
  color: var(--ink-3);
  background: #fff;
}
</style>
