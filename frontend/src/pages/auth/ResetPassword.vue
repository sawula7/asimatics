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
        <div v-if="!done">
          <h1 class="text-2xl font-bold text-white mb-2">Set New Password</h1>
          <p class="text-slate-400 text-sm mb-8">Choose a strong password for your account.</p>
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div>
              <label class="label">New Password</label>
              <input v-model="form.password" type="password" class="input" placeholder="Min. 8 characters" required autocomplete="new-password" />
            </div>
            <div>
              <label class="label">Confirm Password</label>
              <input v-model="form.confirm" type="password" class="input" placeholder="Repeat new password" required />
            </div>
            <div v-if="error" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ error }}</div>
            <button type="submit" class="btn-primary w-full" :disabled="loading">
              <svg v-if="loading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              {{ loading ? 'Resetting...' : 'Reset Password' }}
            </button>
          </form>
        </div>
        <div v-else class="text-center py-4">
          <div class="w-14 h-14 rounded-full bg-green-900/30 border border-green-700/40 flex items-center justify-center mx-auto mb-5">
            <svg class="w-7 h-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h2 class="text-xl font-bold text-white mb-3">Password Reset!</h2>
          <p class="text-slate-400 text-sm mb-6">Your password has been updated. You can now sign in with your new password.</p>
          <RouterLink to="/auth/login" class="btn-primary inline-flex">Sign In</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import api from '@/utils/api';

const route = useRoute();
const form = ref({ password: '', confirm: '' });
const loading = ref(false);
const error = ref('');
const done = ref(false);

async function handleSubmit() {
  error.value = '';
  if (form.value.password !== form.value.confirm) { error.value = 'Passwords do not match'; return; }
  loading.value = true;
  try {
    await api.post('/api/auth/reset-password', { token: route.query.token, password: form.value.password });
    done.value = true;
  } catch (e) {
    error.value = e.response?.data?.error || 'Reset failed. The link may have expired.';
  } finally {
    loading.value = false;
  }
}
</script>
