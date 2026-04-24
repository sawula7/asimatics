<template>
  <div class="min-h-screen bg-hero-gradient flex items-center justify-center px-4 py-20">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center justify-center gap-2 mb-8">
        <div class="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <span class="text-xl font-bold text-white">RouterPower <span class="text-primary-400">Backup</span></span>
      </RouterLink>

      <div class="card p-8">
        <h1 class="text-2xl font-bold text-white mb-2">Create your account</h1>
        <p class="text-slate-400 text-sm mb-8">Join RouterPower Backup and keep your internet running.</p>

        <form @submit.prevent="handleRegister" class="space-y-5">
          <div>
            <label class="label">Full Name</label>
            <input v-model="form.name" type="text" class="input" placeholder="John Smith" required autocomplete="name" />
          </div>
          <div>
            <label class="label">Email Address</label>
            <input v-model="form.email" type="email" class="input" placeholder="john@example.com" required autocomplete="email" />
          </div>
          <div>
            <label class="label">Password</label>
            <div class="relative">
              <input v-model="form.password" :type="showPass ? 'text' : 'password'" class="input pr-12" placeholder="Min. 8 characters" required autocomplete="new-password" />
              <button type="button" @click="showPass = !showPass" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="showPass ? 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21' : 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'"/></svg>
              </button>
            </div>
            <div class="mt-2 flex gap-1">
              <div v-for="i in 4" :key="i" class="h-1 flex-1 rounded-full transition-colors" :class="passwordStrength >= i ? strengthColors[passwordStrength - 1] : 'bg-dark-500'"></div>
            </div>
          </div>

          <div v-if="error" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ error }}</div>

          <button type="submit" class="btn-primary w-full" :disabled="loading">
            <svg v-if="loading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            {{ loading ? 'Creating Account...' : 'Create Account' }}
          </button>
        </form>

        <div class="mt-6 text-center text-sm text-slate-400">
          Already have an account?
          <RouterLink to="/auth/login" class="text-primary-400 hover:text-primary-300 font-medium ml-1">Sign In</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/utils/api';
import { useNotificationStore } from '@/stores/notification';

const router = useRouter();
const notify = useNotificationStore();
const form = ref({ name: '', email: '', password: '' });
const loading = ref(false);
const error = ref('');
const showPass = ref(false);

const passwordStrength = computed(() => {
  const p = form.value.password;
  if (!p) return 0;
  let score = 0;
  if (p.length >= 8) score++;
  if (/[A-Z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  return score;
});
const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];

async function handleRegister() {
  error.value = '';
  loading.value = true;
  try {
    await api.post('/api/auth/register', form.value);
    notify.success('Account created! Please check your email to verify your account.');
    router.push('/auth/login');
  } catch (e) {
    error.value = e.response?.data?.error || 'Registration failed';
  } finally {
    loading.value = false;
  }
}
</script>
