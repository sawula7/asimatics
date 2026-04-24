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
        <div v-if="!sent">
          <h1 class="text-2xl font-bold text-white mb-2">Reset Password</h1>
          <p class="text-slate-400 text-sm mb-8">Enter your email and we'll send you a reset link.</p>
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div>
              <label class="label">Email Address</label>
              <input v-model="email" type="email" class="input" placeholder="john@example.com" required />
            </div>
            <div v-if="error" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ error }}</div>
            <button type="submit" class="btn-primary w-full" :disabled="loading">
              <svg v-if="loading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              {{ loading ? 'Sending...' : 'Send Reset Link' }}
            </button>
          </form>
        </div>
        <div v-else class="text-center py-4">
          <div class="w-14 h-14 rounded-full bg-primary-900/30 border border-primary-700/40 flex items-center justify-center mx-auto mb-5">
            <svg class="w-7 h-7 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <h2 class="text-xl font-bold text-white mb-3">Check your inbox</h2>
          <p class="text-slate-400 text-sm">If an account with that email exists, a password reset link has been sent. Check your spam folder too.</p>
        </div>
        <div class="mt-6 text-center">
          <RouterLink to="/auth/login" class="text-sm text-primary-400 hover:text-primary-300">← Back to Sign In</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '@/utils/api';

const email = ref('');
const loading = ref(false);
const error = ref('');
const sent = ref(false);

async function handleSubmit() {
  error.value = '';
  loading.value = true;
  try {
    await api.post('/api/auth/forgot-password', { email: email.value });
    sent.value = true;
  } catch (e) {
    error.value = e.response?.data?.error || 'Failed to send reset email';
  } finally {
    loading.value = false;
  }
}
</script>
