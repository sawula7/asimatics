<template>
  <div>
    <NavBar />
    <div class="min-h-screen bg-dark-900 pt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Sidebar -->
          <aside class="lg:w-56 shrink-0">
            <div class="card p-5 sticky top-24">
              <div class="flex items-center gap-3 mb-5 pb-5 border-b border-white/5">
                <div class="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                  {{ auth.user?.name?.[0]?.toUpperCase() }}
                </div>
                <div class="min-w-0">
                  <div class="text-white font-medium text-sm truncate">{{ auth.user?.name }}</div>
                  <div class="text-slate-500 text-xs truncate">{{ auth.user?.email }}</div>
                </div>
              </div>
              <nav class="space-y-1">
                <RouterLink v-for="item in navItems" :key="item.to" :to="item.to"
                  class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors"
                  :class="$route.path === item.to ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'">
                  <span>{{ item.icon }}</span>
                  {{ item.label }}
                </RouterLink>
              </nav>
            </div>
          </aside>

          <!-- Content -->
          <main class="flex-1 min-w-0">
            <slot />
          </main>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import NavBar from './NavBar.vue';
import Footer from './Footer.vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const navItems = [
  { to: '/buyer/dashboard', icon: '🏠', label: 'Dashboard' },
  { to: '/buyer/orders', icon: '📦', label: 'My Orders' },
  { to: '/buyer/profile', icon: '👤', label: 'Profile' },
  { to: '/buyer/addresses', icon: '📍', label: 'Addresses' },
  { to: '/buyer/change-password', icon: '🔐', label: 'Change Password' },
];
</script>
