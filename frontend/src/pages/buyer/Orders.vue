<template>
  <BuyerLayout>
    <div>
      <h1 class="text-2xl font-bold text-white mb-8">My Orders</h1>
      <LoadingSpinner v-if="loading" />
      <div v-else-if="orders.length === 0" class="card p-12 text-center">
        <div class="text-6xl mb-4">📦</div>
        <p class="text-slate-400 mb-6">You haven't placed any orders yet.</p>
        <RouterLink to="/products" class="btn-primary inline-flex">Start Shopping</RouterLink>
      </div>
      <div v-else class="space-y-4">
        <div v-for="order in orders" :key="order.id" class="card p-6 hover:border-primary-500/20 transition-all">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <span class="text-white font-bold">#{{ order.orderNumber }}</span>
              <span class="text-slate-500 text-sm ml-3">{{ new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) }}</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="badge" :class="statusBadge(order.status)">{{ order.status }}</span>
              <span class="text-white font-bold">${{ order.total.toFixed(2) }}</span>
              <RouterLink :to="`/buyer/orders/${order.id}`" class="btn-ghost text-sm py-1.5 px-3">View Details</RouterLink>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="item in order.items?.slice(0,3)" :key="item.id" class="text-xs bg-dark-600 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">
              {{ item.name }} ×{{ item.quantity }}
            </span>
            <span v-if="order.items?.length > 3" class="text-xs text-slate-500 self-center">+{{ order.items.length - 3 }} more</span>
          </div>
        </div>
      </div>
    </div>
  </BuyerLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import BuyerLayout from '@/components/common/BuyerLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import api from '@/utils/api';

const orders = ref([]);
const loading = ref(true);

onMounted(async () => {
  try { const { data } = await api.get('/api/orders'); orders.value = data; }
  finally { loading.value = false; }
});

function statusBadge(s) {
  const m = { PENDING: 'bg-yellow-900/40 text-yellow-400', PROCESSING: 'bg-blue-900/40 text-blue-400', SHIPPED: 'bg-cyan-900/40 text-cyan-400', DELIVERED: 'bg-green-900/40 text-green-400', CANCELLED: 'bg-red-900/40 text-red-400' };
  return m[s] || 'bg-slate-700 text-slate-300';
}
</script>
