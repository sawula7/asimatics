import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([]);

  function add(message, type = 'success', duration = 4000) {
    const id = Date.now();
    notifications.value.push({ id, message, type });
    if (duration > 0) setTimeout(() => remove(id), duration);
    return id;
  }

  function remove(id) {
    notifications.value = notifications.value.filter((n) => n.id !== id);
  }

  const success = (msg) => add(msg, 'success');
  const error = (msg) => add(msg, 'error');
  const info = (msg) => add(msg, 'info');

  return { notifications, add, remove, success, error, info };
});
