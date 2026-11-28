import { defineStore } from 'pinia';
import { ref } from 'vue';

// Success/error messages shown in the bottom corner of every page
export const useNotificationsStore = defineStore('notifications', () => {
  const messages = ref([]);
  let nextId = 1;

  function remove(id) {
    messages.value = messages.value.filter((m) => m.id !== id);
  }

  function show(text, type) {
    const id = nextId++;
    messages.value.push({ id, text, type });
    setTimeout(() => remove(id), 4000);
  }

  const success = (text) => show(text, 'success');
  const error = (text) => show(text, 'error');

  return { messages, success, error, remove };
});
