<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-bold text-white">Orders</h2>
        <p class="text-slate-500 text-sm mt-0.5">{{ total }} orders total</p>
      </div>
      <select v-model="filterStatus" class="input w-44 text-sm">
        <option value="">All Statuses</option>
        <option v-for="s in statuses" :key="s" :value="s">{{ s }}</option>
      </select>
    </div>

    <div class="card overflow-hidden">
      <LoadingSpinner v-if="loading" />
      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-dark-700/50">
            <tr class="text-slate-500 text-left">
              <th class="py-3 px-4 font-medium">Order #</th>
              <th class="py-3 px-4 font-medium">Customer</th>
              <th class="py-3 px-4 font-medium">Date</th>
              <th class="py-3 px-4 font-medium">Status</th>
              <th class="py-3 px-4 font-medium">Payment</th>
              <th class="py-3 px-4 font-medium text-right">Total</th>
              <th class="py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id" class="border-t border-white/5 hover:bg-white/2 transition-colors">
              <td class="py-3 px-4 text-white font-medium">{{ order.orderNumber }}</td>
              <td class="py-3 px-4"><div class="text-slate-300">{{ order.user?.name }}</div><div class="text-slate-500 text-xs">{{ order.user?.email }}</div></td>
              <td class="py-3 px-4 text-slate-400">{{ new Date(order.createdAt).toLocaleDateString() }}</td>
              <td class="py-3 px-4">
                <select :value="order.status" @change="updateStatus(order, $event.target.value, null)" class="bg-transparent text-sm border-0 p-0 focus:ring-0 cursor-pointer" :class="statusText(order.status)">
                  <option v-for="s in statuses" :key="s" :value="s">{{ s }}</option>
                </select>
              </td>
              <td class="py-3 px-4"><span class="badge" :class="order.paymentStatus === 'PAID' ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'">{{ order.paymentStatus }}</span></td>
              <td class="py-3 px-4 text-right text-white font-semibold">${{ order.total.toFixed(2) }}</td>
              <td class="py-3 px-4">
                <button @click="markPaid(order)" v-if="order.paymentStatus !== 'PAID'" class="btn-ghost text-xs py-1 px-2 text-green-400">Mark Paid</button>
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
const orders = ref([]);
const loading = ref(true);
const total = ref(0);
const pages = ref(1);
const page = ref(1);
const filterStatus = ref('');
const statuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

watch([filterStatus, page], fetchOrders);
onMounted(fetchOrders);

async function fetchOrders() {
  loading.value = true;
  try {
    const params = new URLSearchParams({ page: page.value, limit: 20 });
    if (filterStatus.value) params.set('status', filterStatus.value);
    const { data } = await api.get(`/api/admin/orders?${params}`);
    orders.value = data.orders;
    total.value = data.total;
    pages.value = Math.ceil(data.total / 20);
  } finally { loading.value = false; }
}

async function updateStatus(order, status, paymentStatus) {
  await api.put(`/api/admin/orders/${order.id}`, { ...(status && { status }), ...(paymentStatus && { paymentStatus }) });
  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  notify.success('Order updated');
}

async function markPaid(order) {
  await updateStatus(order, null, 'PAID');
}

function statusText(s) {
  const m = { PENDING: 'text-yellow-400', PROCESSING: 'text-blue-400', SHIPPED: 'text-cyan-400', DELIVERED: 'text-green-400', CANCELLED: 'text-red-400' };
  return m[s] || 'text-slate-300';
}
</script>
