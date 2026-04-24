<template>
  <div class="min-h-screen bg-hero-gradient flex items-center justify-center px-4">
    <div class="w-full max-w-md text-center card p-10">
      <div v-if="status === 'loading'">
        <div class="w-16 h-16 border-4 border-dark-600 border-t-primary-500 rounded-full animate-spin mx-auto mb-6"></div>
        <p class="text-slate-300">Verifying your email...</p>
      </div>
      <div v-else-if="status === 'success'">
        <div class="w-16 h-16 rounded-full bg-green-900/30 border border-green-700/40 flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h1 class="text-2xl font-bold text-white mb-3">Email Verified!</h1>
        <p class="text-slate-400 mb-8">Your account is now active. You can sign in and start shopping.</p>
        <RouterLink to="/auth/login" class="btn-primary inline-flex">Sign In Now</RouterLink>
      </div>
      <div v-else>
        <div class="w-16 h-16 rounded-full bg-red-900/30 border border-red-700/40 flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </div>
        <h1 class="text-2xl font-bold text-white mb-3">Verification Failed</h1>
        <p class="text-slate-400 mb-8">{{ message }}</p>
        <RouterLink to="/auth/register" class="btn-primary inline-flex">Register Again</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '@/utils/api';

const route = useRoute();
const status = ref('loading');
const message = ref('');

onMounted(async () => {
  const token = route.query.token;
  if (!token) { status.value = 'error'; message.value = 'No verification token provided.'; return; }
  try {
    await api.get(`/api/auth/verify-email?token=${token}`);
    status.value = 'success';
  } catch (e) {
    status.value = 'error';
    message.value = e.response?.data?.error || 'This link is invalid or has expired.';
  }
});
</script>
