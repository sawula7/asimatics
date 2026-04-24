<template>
  <BuyerLayout>
    <div>
      <h1 class="text-2xl font-bold text-white mb-8">Change Password</h1>
      <div class="card p-8 max-w-lg">
        <form @submit.prevent="handleChange" class="space-y-5">
          <div>
            <label class="label">Current Password</label>
            <input v-model="form.currentPassword" type="password" class="input" required autocomplete="current-password" />
          </div>
          <div>
            <label class="label">New Password</label>
            <input v-model="form.newPassword" type="password" class="input" placeholder="Min. 8 characters" required autocomplete="new-password" />
          </div>
          <div>
            <label class="label">Confirm New Password</label>
            <input v-model="form.confirmPassword" type="password" class="input" required />
          </div>
          <div v-if="error" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ error }}</div>
          <button type="submit" class="btn-primary" :disabled="loading">
            <svg v-if="loading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            {{ loading ? 'Changing...' : 'Change Password' }}
          </button>
        </form>
      </div>
    </div>
  </BuyerLayout>
</template>

<script setup>
import { ref } from 'vue';
import BuyerLayout from '@/components/common/BuyerLayout.vue';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const notify = useNotificationStore();
const form = ref({ currentPassword: '', newPassword: '', confirmPassword: '' });
const loading = ref(false);
const error = ref('');

async function handleChange() {
  error.value = '';
  if (form.value.newPassword !== form.value.confirmPassword) { error.value = 'New passwords do not match'; return; }
  loading.value = true;
  try {
    await api.put('/api/auth/change-password', { currentPassword: form.value.currentPassword, newPassword: form.value.newPassword });
    notify.success('Password changed successfully');
    form.value = { currentPassword: '', newPassword: '', confirmPassword: '' };
  } catch (e) {
    error.value = e.response?.data?.error || 'Failed to change password';
  } finally {
    loading.value = false;
  }
}
</script>
