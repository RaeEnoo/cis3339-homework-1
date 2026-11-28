<script setup>
import { useNotificationsStore } from '@/stores/notifications';

const notifications = useNotificationsStore();
</script>

<template>
  <!-- aria-live makes screen readers read new messages out loud -->
  <div class="toasts" aria-live="polite">
    <div v-for="msg in notifications.messages" :key="msg.id" class="toast" :class="msg.type" role="status">
      <span>{{ msg.text }}</span>
      <button type="button" aria-label="Close message" @click="notifications.remove(msg.id)">×</button>
    </div>
  </div>
</template>

<style scoped>
.toasts {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  display: grid;
  gap: 0.5rem;
  width: min(360px, calc(100% - 2rem));
  z-index: 50;
}

.toast {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.8rem 1rem;
  border-radius: var(--radius-sm);
  color: #fff;
  background: var(--green);
  box-shadow: 0 6px 20px rgb(0 0 0 / 15%);
}

.toast.error {
  background: var(--danger);
}

.toast button {
  background: none;
  border: 0;
  color: #fff;
  font-size: 1.2rem;
  cursor: pointer;
}
</style>
