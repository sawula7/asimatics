<template>
  <BuyerLayout>
    <div>
      <h1 class="text-2xl font-bold text-white mb-2">Dashboard</h1>
      <p class="text-slate-400 mb-8">Welcome back, {{ auth.user?.name?.split(' ')[0] }}!</p>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="card p-6">
          <div class="text-3xl mb-2">{{ stat.icon }}</div>
          <div class="text-2xl font-bold text-white mb-1">{{ stat.value }}</div>
          <div class="text-slate-400 text-sm">{{ stat.label }}</div>
        </div>
      </div>

      <div class="card p-6">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-bold text-white">Recent Orders</h2>
          <RouterLink to="/buyer/orders" class="text-sm text-primary-400 hover:text-primary-300">View all →</RouterLink>
        </div>
        <LoadingSpinner v-if="loading" />
        <div v-else-if="orders.length === 0" class="text-center py-10">
          <p class="text-slate-500 mb-4">No orders yet.</p>
          <RouterLink to="/products" class="btn-primary text-sm inline-flex">Start Shopping</RouterLink>
        </div>
        <div v-else class="space-y-3">
          <div v-for="order in orders.slice(0,5)" :key="order.id" class="flex items-center justify-between p-4 bg-dark-600 rounded-xl border border-white/5 hover:border-primary-500/20 transition-all">
            <div>
              <div class="text-white font-medium text-sm">#{{ order.orderNumber }}</div>
              <div class="text-slate-500 text-xs mt-0.5">{{ new Date(order.createdAt).toLocaleDateString() }} · {{ order.items?.length }} item(s)</div>
            </div>
            <div class="flex items-center gap-3">
              <span class="badge" :class="statusBadge(order.status)">{{ order.status }}</span>
              <span class="text-white font-semibold text-sm">${{ order.total.toFixed(2) }}</span>
              <RouterLink :to="`/buyer/orders/${order.id}`" class="text-primary-400 hover:text-primary-300">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BuyerLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import BuyerLayout from '@/components/common/BuyerLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuthStore } from '@/stores/auth';
import api from '@/utils/api';

const auth = useAuthStore();
const orders = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { data } = await api.get('/api/orders');
    orders.value = data;
  } finally {
    loading.value = false;
  }
});

const stats = computed(() => [
  { icon: '📦', value: orders.value.length, label: 'Total Orders' },
  { icon: '✅', value: orders.value.filter(o => o.status === 'DELIVERED').length, label: 'Delivered' },
  { icon: '🚚', value: orders.value.filter(o => o.status === 'SHIPPED').length, label: 'In Transit' },
]);

function statusBadge(s) {
  const m = { PENDING: 'bg-yellow-900/40 text-yellow-400', PROCESSING: 'bg-blue-900/40 text-blue-400', SHIPPED: 'bg-cyan-900/40 text-cyan-400', DELIVERED: 'bg-green-900/40 text-green-400', CANCELLED: 'bg-red-900/40 text-red-400' };
  return m[s] || 'bg-slate-700 text-slate-300';
}
</script>
