<template>
  <BuyerLayout>
    <div>
      <h1 class="text-2xl font-bold text-white mb-8">My Profile</h1>
      <div class="card p-8 max-w-lg">
        <form @submit.prevent="handleUpdate" class="space-y-5">
          <div>
            <label class="label">Full Name</label>
            <input v-model="form.name" type="text" class="input" placeholder="Your full name" required />
          </div>
          <div>
            <label class="label">Email Address</label>
            <input :value="auth.user?.email" type="email" class="input opacity-60" disabled />
            <p class="text-slate-500 text-xs mt-1.5">Email cannot be changed. Contact support if needed.</p>
          </div>
          <div>
            <label class="label">Member Since</label>
            <input :value="new Date(auth.user?.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })" class="input opacity-60" disabled />
          </div>
          <div v-if="error" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ error }}</div>
          <button type="submit" class="btn-primary" :disabled="loading">
            <svg v-if="loading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            {{ loading ? 'Saving...' : 'Save Changes' }}
          </button>
        </form>
      </div>
    </div>
  </BuyerLayout>
</template>

<script setup>
import { ref } from 'vue';
import BuyerLayout from '@/components/common/BuyerLayout.vue';
import { useAuthStore } from '@/stores/auth';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const auth = useAuthStore();
const notify = useNotificationStore();
const form = ref({ name: auth.user?.name || '' });
const loading = ref(false);
const error = ref('');

async function handleUpdate() {
  error.value = '';
  loading.value = true;
  try {
    const { data } = await api.put('/api/user/profile', form.value);
    auth.user = { ...auth.user, ...data };
    localStorage.setItem('user', JSON.stringify(auth.user));
    notify.success('Profile updated successfully');
  } catch (e) {
    error.value = e.response?.data?.error || 'Update failed';
  } finally {
    loading.value = false;
  }
}
</script>
