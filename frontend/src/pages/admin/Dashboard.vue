<template>
  <AdminLayout>
    <LoadingSpinner v-if="loading" />
    <div v-else>
      <!-- Stats cards -->
      <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="card p-6 flex items-start gap-4">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" :class="stat.bg">{{ stat.icon }}</div>
          <div>
            <div class="text-2xl font-black text-white">{{ stat.value }}</div>
            <div class="text-slate-400 text-sm">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- Recent Orders -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-bold text-white">Recent Orders</h2>
          <RouterLink to="/admin/orders" class="text-sm text-primary-400 hover:text-primary-300">View all →</RouterLink>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-slate-500 border-b border-white/5">
                <th class="text-left py-3 pr-4 font-medium">Order</th>
                <th class="text-left py-3 pr-4 font-medium">Customer</th>
                <th class="text-left py-3 pr-4 font-medium">Status</th>
                <th class="text-right py-3 font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in data?.recentOrders" :key="order.id" class="border-b border-white/5 hover:bg-white/2 transition-colors">
                <td class="py-3 pr-4 text-white font-medium">#{{ order.orderNumber }}</td>
                <td class="py-3 pr-4 text-slate-300">{{ order.user?.name }}</td>
                <td class="py-3 pr-4"><span class="badge" :class="statusBadge(order.status)">{{ order.status }}</span></td>
                <td class="py-3 text-right text-white font-semibold">${{ order.total.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AdminLayout from '@/components/common/AdminLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import api from '@/utils/api';

const data = ref(null);
const loading = ref(true);

onMounted(async () => {
  try { const res = await api.get('/api/admin/stats'); data.value = res.data; }
  finally { loading.value = false; }
});

const stats = computed(() => [
  { icon: '👥', label: 'Total Users', value: data.value?.totalUsers || 0, bg: 'bg-primary-600/15' },
  { icon: '🛒', label: 'Total Orders', value: data.value?.totalOrders || 0, bg: 'bg-accent-500/15' },
  { icon: '📦', label: 'Active Products', value: data.value?.totalProducts || 0, bg: 'bg-green-500/10' },
  { icon: '💰', label: 'Total Revenue', value: `$${(data.value?.totalRevenue || 0).toFixed(0)}`, bg: 'bg-yellow-500/10' },
]);

function statusBadge(s) {
  const m = { PENDING: 'bg-yellow-900/40 text-yellow-400', PROCESSING: 'bg-blue-900/40 text-blue-400', SHIPPED: 'bg-cyan-900/40 text-cyan-400', DELIVERED: 'bg-green-900/40 text-green-400', CANCELLED: 'bg-red-900/40 text-red-400' };
  return m[s] || 'bg-slate-700 text-slate-300';
}
</script>
