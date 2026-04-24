<template>
  <div class="min-h-screen bg-dark-900 flex">
    <!-- Sidebar -->
    <aside class="w-56 shrink-0 bg-dark-800 border-r border-white/5 fixed left-0 top-0 bottom-0 z-30 flex flex-col">
      <RouterLink to="/" class="flex items-center gap-2 p-5 border-b border-white/5">
        <div class="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <span class="text-sm font-bold text-white">RouterPower</span>
      </RouterLink>

      <div class="p-3 flex-1 overflow-y-auto">
        <div class="text-xs font-semibold text-slate-600 uppercase tracking-widest px-3 py-2 mb-1">Admin Panel</div>
        <nav class="space-y-1">
          <RouterLink v-for="item in navItems" :key="item.to" :to="item.to"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors"
            :class="$route.path.startsWith(item.to) ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'">
            <span class="text-base">{{ item.icon }}</span>
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>

      <div class="p-3 border-t border-white/5">
        <button @click="handleLogout" class="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-900/10 transition-colors">
          <span>🚪</span> Sign Out
        </button>
      </div>
    </aside>

    <!-- Main -->
    <div class="ml-56 flex-1 flex flex-col">
      <!-- Top bar -->
      <header class="bg-dark-800 border-b border-white/5 px-8 py-4 flex items-center justify-between">
        <h1 class="text-white font-semibold">{{ pageTitle }}</h1>
        <div class="flex items-center gap-2 text-sm text-slate-400">
          <div class="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xs">
            {{ auth.user?.name?.[0]?.toUpperCase() }}
          </div>
          {{ auth.user?.name }}
        </div>
      </header>

      <main class="flex-1 p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const navItems = [
  { to: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/admin/products', icon: '📦', label: 'Products' },
  { to: '/admin/orders', icon: '🛒', label: 'Orders' },
  { to: '/admin/users', icon: '👥', label: 'Users' },
];

const pageTitle = computed(() => navItems.find(n => route.path.startsWith(n.to))?.label || 'Admin');

function handleLogout() { auth.logout(); router.push('/'); }
</script>
