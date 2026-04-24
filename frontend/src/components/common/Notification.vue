<template>
  <Teleport to="body">
    <div class="fixed top-4 right-4 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <TransitionGroup name="notif">
        <div v-for="n in store.notifications" :key="n.id"
          class="pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-xl shadow-black/40 border backdrop-blur-sm cursor-pointer"
          :class="{
            'bg-green-900/90 border-green-700/50 text-green-100': n.type === 'success',
            'bg-red-900/90 border-red-700/50 text-red-100': n.type === 'error',
            'bg-blue-900/90 border-blue-700/50 text-blue-100': n.type === 'info',
          }"
          @click="store.remove(n.id)">
          <svg v-if="n.type === 'success'" class="w-5 h-5 shrink-0 mt-0.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <svg v-else-if="n.type === 'error'" class="w-5 h-5 shrink-0 mt-0.5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          <svg v-else class="w-5 h-5 shrink-0 mt-0.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span class="text-sm font-medium leading-relaxed">{{ n.message }}</span>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useNotificationStore } from '@/stores/notification';
const store = useNotificationStore();
</script>

<style scoped>
.notif-enter-active { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.notif-leave-active { transition: all 0.2s ease; }
.notif-enter-from { opacity: 0; transform: translateX(100%); }
.notif-leave-to { opacity: 0; transform: translateX(100%); }
.notif-move { transition: transform 0.3s ease; }
</style>
