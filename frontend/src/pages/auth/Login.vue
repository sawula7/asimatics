<template>
  <div class="min-h-screen bg-hero-gradient flex items-center justify-center px-4 py-20">
    <div class="w-full max-w-md">
      <RouterLink to="/" class="flex items-center justify-center gap-2 mb-8">
        <div class="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <span class="text-xl font-bold text-white">RouterPower <span class="text-primary-400">Backup</span></span>
      </RouterLink>

      <div class="card p-8">
        <h1 class="text-2xl font-bold text-white mb-2">Welcome back</h1>
        <p class="text-slate-400 text-sm mb-8">Sign in to your RouterPower Backup account.</p>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="label">Email Address</label>
            <input v-model="form.email" type="email" class="input" placeholder="john@example.com" required autocomplete="email" />
          </div>
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label class="label mb-0">Password</label>
              <RouterLink to="/auth/forgot-password" class="text-xs text-primary-400 hover:text-primary-300">Forgot password?</RouterLink>
            </div>
            <div class="relative">
              <input v-model="form.password" :type="showPass ? 'text' : 'password'" class="input pr-12" placeholder="Your password" required autocomplete="current-password" />
              <button type="button" @click="showPass = !showPass" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="showPass ? 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21' : 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'"/></svg>
              </button>
            </div>
          </div>

          <div v-if="error" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ error }}</div>

          <button type="submit" class="btn-primary w-full" :disabled="loading">
            <svg v-if="loading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            {{ loading ? 'Signing In...' : 'Sign In' }}
          </button>
        </form>

        <div class="mt-6 text-center text-sm text-slate-400">
          Don't have an account?
          <RouterLink to="/auth/register" class="text-primary-400 hover:text-primary-300 font-medium ml-1">Create one free</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();
const notify = useNotificationStore();
const form = ref({ email: '', password: '' });
const loading = ref(false);
const error = ref('');
const showPass = ref(false);

async function handleLogin() {
  error.value = '';
  loading.value = true;
  try {
    const { data } = await api.post('/api/auth/login', form.value);
    auth.setAuth(data.token, data.user);
    notify.success(`Welcome back, ${data.user.name.split(' ')[0]}!`);
    const redirect = route.query.redirect;
    router.push(redirect || (data.user.role === 'ADMIN' ? '/admin/dashboard' : '/buyer/dashboard'));
  } catch (e) {
    error.value = e.response?.data?.error || 'Login failed';
  } finally {
    loading.value = false;
  }
}
</script>
