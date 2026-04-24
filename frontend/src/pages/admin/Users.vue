<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-bold text-white">Users</h2>
        <p class="text-slate-500 text-sm mt-0.5">{{ total }} registered users</p>
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="p-4 border-b border-white/5">
        <input v-model="search" type="text" class="input max-w-sm" placeholder="Search by name or email..." />
      </div>
      <LoadingSpinner v-if="loading" />
      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-dark-700/50">
            <tr class="text-slate-500 text-left">
              <th class="py-3 px-4 font-medium">User</th>
              <th class="py-3 px-4 font-medium">Role</th>
              <th class="py-3 px-4 font-medium">Verified</th>
              <th class="py-3 px-4 font-medium">Orders</th>
              <th class="py-3 px-4 font-medium">Joined</th>
              <th class="py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="border-t border-white/5 hover:bg-white/2 transition-colors">
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xs shrink-0">{{ user.name?.[0]?.toUpperCase() }}</div>
                  <div>
                    <div class="text-white font-medium">{{ user.name }}</div>
                    <div class="text-slate-500 text-xs">{{ user.email }}</div>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4"><span class="badge" :class="user.role === 'ADMIN' ? 'bg-purple-900/40 text-purple-400' : 'bg-slate-700/50 text-slate-400'">{{ user.role }}</span></td>
              <td class="py-3 px-4"><span :class="user.isVerified ? 'text-green-400' : 'text-yellow-400'">{{ user.isVerified ? '✓ Yes' : '✗ No' }}</span></td>
              <td class="py-3 px-4 text-slate-300">{{ user._count?.orders || 0 }}</td>
              <td class="py-3 px-4 text-slate-400">{{ new Date(user.createdAt).toLocaleDateString() }}</td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button v-if="!user.isVerified" @click="verifyUser(user)" class="btn-ghost text-xs py-1 px-2 text-green-400">Verify</button>
                  <button @click="toggleRole(user)" class="btn-ghost text-xs py-1 px-2" :class="user.role === 'ADMIN' ? 'text-red-400' : 'text-primary-400'">
                    {{ user.role === 'ADMIN' ? 'Remove Admin' : 'Make Admin' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="pages > 1" class="flex gap-2 mt-4">
      <button v-for="p in pages" :key="p" @click="page = p" class="w-9 h-9 rounded-lg text-sm" :class="page === p ? 'bg-primary-600 text-white' : 'bg-dark-700 text-slate-400 hover:text-white'">{{ p }}</button>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import AdminLayout from '@/components/common/AdminLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const notify = useNotificationStore();
const users = ref([]);
const loading = ref(true);
const total = ref(0);
const pages = ref(1);
const page = ref(1);
const search = ref('');

let st;
watch(search, () => { clearTimeout(st); st = setTimeout(() => { page.value = 1; fetchUsers(); }, 400); });
watch(page, fetchUsers);
onMounted(fetchUsers);

async function fetchUsers() {
  loading.value = true;
  try {
    const params = new URLSearchParams({ page: page.value, limit: 20 });
    if (search.value) params.set('search', search.value);
    const { data } = await api.get(`/api/admin/users?${params}`);
    users.value = data.users;
    total.value = data.total;
    pages.value = Math.ceil(data.total / 20);
  } finally { loading.value = false; }
}

async function verifyUser(user) {
  await api.put(`/api/admin/users/${user.id}`, { isVerified: true });
  user.isVerified = true;
  notify.success(`${user.name} verified`);
}

async function toggleRole(user) {
  const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
  if (!confirm(`Make ${user.name} a ${newRole}?`)) return;
  await api.put(`/api/admin/users/${user.id}`, { role: newRole });
  user.role = newRole;
  notify.success(`${user.name} is now ${newRole}`);
}
</script>
