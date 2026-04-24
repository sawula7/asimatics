<template>
  <BuyerLayout>
    <LoadingSpinner v-if="loading" />
    <div v-else-if="order">
      <div class="flex items-center gap-3 mb-8">
        <RouterLink to="/buyer/orders" class="btn-ghost py-1.5 px-3 text-sm">← Back</RouterLink>
        <h1 class="text-2xl font-bold text-white">Order #{{ order.orderNumber }}</h1>
        <span class="badge" :class="statusBadge(order.status)">{{ order.status }}</span>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Items -->
        <div class="lg:col-span-2 space-y-4">
          <div class="card p-6">
            <h2 class="text-lg font-bold text-white mb-5">Order Items</h2>
            <div v-for="item in order.items" :key="item.id" class="flex gap-4 py-4 border-b border-white/5 last:border-0">
              <RouterLink v-if="item.product" :to="`/products/${item.product.slug}`" class="w-16 h-16 rounded-xl overflow-hidden bg-dark-600 shrink-0">
                <img v-if="item.product.images?.[0]" :src="item.product.images[0]" :alt="item.name" class="w-full h-full object-cover" />
              </RouterLink>
              <div class="flex-1">
                <div class="text-white font-medium">{{ item.name }}</div>
                <div class="text-slate-500 text-sm mt-0.5">Qty: {{ item.quantity }} × ${{ item.price.toFixed(2) }}</div>
              </div>
              <div class="text-white font-semibold">${{ (item.price * item.quantity).toFixed(2) }}</div>
            </div>
          </div>

          <!-- Addresses -->
          <div class="grid sm:grid-cols-2 gap-4">
            <div class="card p-5">
              <h3 class="text-white font-semibold mb-3 flex items-center gap-2"><span>📦</span> Shipping Address</h3>
              <AddressDisplay :address="order.shippingAddress" />
            </div>
            <div class="card p-5">
              <h3 class="text-white font-semibold mb-3 flex items-center gap-2"><span>💳</span> Billing Address</h3>
              <AddressDisplay :address="order.billingAddress" />
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="card p-6 h-fit">
          <h2 class="text-lg font-bold text-white mb-5">Order Summary</h2>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between text-slate-400"><span>Subtotal</span><span class="text-white">${{ order.subtotal.toFixed(2) }}</span></div>
            <div class="flex justify-between text-slate-400"><span>Shipping</span><span class="text-white">{{ order.shippingCost === 0 ? 'FREE' : `$${order.shippingCost.toFixed(2)}` }}</span></div>
            <div class="flex justify-between text-slate-400"><span>Tax (10%)</span><span class="text-white">${{ order.tax.toFixed(2) }}</span></div>
            <div class="border-t border-white/10 pt-3 flex justify-between text-white font-bold text-base"><span>Total</span><span>${{ order.total.toFixed(2) }}</span></div>
          </div>
          <div class="mt-5 pt-5 border-t border-white/5 text-sm text-slate-500">
            <div class="flex justify-between mb-2"><span>Order Date</span><span class="text-slate-300">{{ new Date(order.createdAt).toLocaleDateString() }}</span></div>
            <div class="flex justify-between"><span>Payment</span><span class="badge" :class="order.paymentStatus === 'PAID' ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'">{{ order.paymentStatus }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </BuyerLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import BuyerLayout from '@/components/common/BuyerLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import api from '@/utils/api';

const route = useRoute();
const order = ref(null);
const loading = ref(true);

onMounted(async () => {
  try { const { data } = await api.get(`/api/orders/${route.params.id}`); order.value = data; }
  finally { loading.value = false; }
});

function statusBadge(s) {
  const m = { PENDING: 'bg-yellow-900/40 text-yellow-400', PROCESSING: 'bg-blue-900/40 text-blue-400', SHIPPED: 'bg-cyan-900/40 text-cyan-400', DELIVERED: 'bg-green-900/40 text-green-400', CANCELLED: 'bg-red-900/40 text-red-400' };
  return m[s] || 'bg-slate-700 text-slate-300';
}

const AddressDisplay = {
  props: ['address'],
  template: `<div v-if="address" class="text-sm text-slate-400 space-y-0.5">
    <div class="text-white">{{ address.firstName }} {{ address.lastName }}</div>
    <div>{{ address.address1 }}</div>
    <div v-if="address.address2">{{ address.address2 }}</div>
    <div>{{ address.city }}, {{ address.state }} {{ address.postalCode }}</div>
    <div>{{ address.country }}</div>
    <div v-if="address.phone">{{ address.phone }}</div>
  </div>`,
};
</script>
