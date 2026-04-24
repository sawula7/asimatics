<template>
  <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-dark-900/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/30' : 'bg-transparent'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 group">
          <div class="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center group-hover:bg-primary-500 transition-colors">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="font-bold text-white text-lg hidden sm:block">RouterPower<span class="text-primary-400"> Backup</span></span>
        </RouterLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink to="/" class="btn-ghost text-sm" :class="{ 'text-primary-400': $route.path === '/' }">Home</RouterLink>
          <RouterLink to="/products" class="btn-ghost text-sm" :class="{ 'text-primary-400': $route.path.startsWith('/products') }">Shop</RouterLink>
        </div>

        <!-- Right actions -->
        <div class="flex items-center gap-2">
          <!-- Cart -->
          <button @click="cart.isOpen = true" class="relative btn-ghost p-2">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 5.6M7 13l-1.4 5.6m0 0h13.8M17 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-8 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
            </svg>
            <span v-if="cart.count > 0" class="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{{ cart.count }}</span>
          </button>

          <!-- Auth -->
          <template v-if="auth.isLoggedIn">
            <div class="relative" ref="menuRef">
              <button @click="menuOpen = !menuOpen" class="flex items-center gap-2 btn-ghost py-1.5 px-3">
                <div class="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold text-white">
                  {{ auth.user?.name?.[0]?.toUpperCase() }}
                </div>
                <span class="hidden sm:block text-sm">{{ auth.user?.name?.split(' ')[0] }}</span>
                <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': menuOpen }" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </button>
              <Transition name="slide-up">
                <div v-if="menuOpen" class="absolute right-0 mt-2 w-48 card py-1 shadow-xl shadow-black/50">
                  <template v-if="auth.isAdmin">
                    <RouterLink to="/admin/dashboard" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Admin Dashboard</RouterLink>
                    <RouterLink to="/admin/products" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Products</RouterLink>
                    <RouterLink to="/admin/orders" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Orders</RouterLink>
                    <RouterLink to="/admin/users" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Users</RouterLink>
                  </template>
                  <template v-else>
                    <RouterLink to="/buyer/dashboard" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Dashboard</RouterLink>
                    <RouterLink to="/buyer/orders" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">My Orders</RouterLink>
                    <RouterLink to="/buyer/profile" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Profile</RouterLink>
                    <RouterLink to="/buyer/addresses" @click="menuOpen = false" class="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Addresses</RouterLink>
                  </template>
                  <div class="border-t border-white/5 mt-1 pt-1">
                    <button @click="handleLogout" class="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors">Sign Out</button>
                  </div>
                </div>
              </Transition>
            </div>
          </template>
          <template v-else>
            <RouterLink to="/auth/login" class="btn-ghost text-sm hidden sm:flex">Sign In</RouterLink>
            <RouterLink to="/auth/register" class="btn-primary text-sm py-2 px-4">Get Started</RouterLink>
          </template>

          <!-- Mobile menu -->
          <button @click="mobileOpen = !mobileOpen" class="md:hidden btn-ghost p-2 ml-1">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'" /></svg>
          </button>
        </div>
      </div>

      <!-- Mobile Nav -->
      <Transition name="slide-up">
        <div v-if="mobileOpen" class="md:hidden border-t border-white/5 py-3 space-y-1 pb-4">
          <RouterLink to="/" @click="mobileOpen = false" class="block btn-ghost text-sm">Home</RouterLink>
          <RouterLink to="/products" @click="mobileOpen = false" class="block btn-ghost text-sm">Shop</RouterLink>
          <RouterLink v-if="!auth.isLoggedIn" to="/auth/login" @click="mobileOpen = false" class="block btn-ghost text-sm">Sign In</RouterLink>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useCartStore } from '@/stores/cart';

const auth = useAuthStore();
const cart = useCartStore();
const router = useRouter();
const scrolled = ref(false);
const menuOpen = ref(false);
const mobileOpen = ref(false);
const menuRef = ref(null);

function handleScroll() { scrolled.value = window.scrollY > 20; }
function handleClickOutside(e) { if (menuRef.value && !menuRef.value.contains(e.target)) menuOpen.value = false; }
function handleLogout() { auth.logout(); menuOpen.value = false; router.push('/'); }

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  document.addEventListener('click', handleClickOutside);
});
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('click', handleClickOutside);
});
</script>
