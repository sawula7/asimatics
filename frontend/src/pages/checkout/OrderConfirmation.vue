<template>
  <div>
    <NavBar />
    <main class="min-h-screen bg-dark-900 pt-24 pb-20">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <LoadingSpinner v-if="loading" />
        <div v-else-if="order">
          <!-- Success animation -->
          <div class="w-24 h-24 rounded-full bg-green-900/30 border-2 border-green-500 flex items-center justify-center mx-auto mb-8 glow-blue" style="box-shadow: 0 0 40px rgba(34, 197, 94, 0.3);">
            <svg class="w-12 h-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          </div>

          <h1 class="text-4xl font-black text-white mb-3">Order Confirmed!</h1>
          <p class="text-slate-400 text-lg mb-2">Thank you for your purchase.</p>
          <p class="text-slate-500 text-sm mb-8">A confirmation email has been sent to your inbox.</p>

          <div class="card p-6 text-left mb-8">
            <div class="flex items-center justify-between mb-5">
              <div>
                <div class="text-xs text-slate-500 mb-1">Order Number</div>
                <div class="text-xl font-bold text-white">#{{ order.orderNumber }}</div>
              </div>
              <span class="badge bg-green-900/40 text-green-400 border border-green-700/30">CONFIRMED</span>
            </div>

            <div class="space-y-3 mb-5">
              <div v-for="item in order.items" :key="item.id" class="flex justify-between text-sm py-2 border-b border-white/5">
                <span class="text-slate-300">{{ item.name }} ×{{ item.quantity }}</span>
                <span class="text-white font-medium">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>

            <div class="space-y-2 text-sm">
              <div class="flex justify-between text-slate-400"><span>Subtotal</span><span>${{ order.subtotal.toFixed(2) }}</span></div>
              <div class="flex justify-between text-slate-400"><span>Shipping</span><span>{{ order.shippingCost === 0 ? 'FREE' : `$${order.shippingCost.toFixed(2)}` }}</span></div>
              <div class="flex justify-between text-slate-400"><span>Tax</span><span>${{ order.tax.toFixed(2) }}</span></div>
              <div class="border-t border-white/10 pt-3 flex justify-between text-white font-bold text-lg"><span>Total</span><span>${{ order.total.toFixed(2) }}</span></div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink :to="`/buyer/orders/${order.id}`" class="btn-primary inline-flex">View Order Details</RouterLink>
            <RouterLink to="/products" class="btn-secondary inline-flex">Continue Shopping</RouterLink>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import api from '@/utils/api';

const route = useRoute();
const order = ref(null);
const loading = ref(true);

onMounted(async () => {
  try { const { data } = await api.get(`/api/orders/${route.params.id}`); order.value = data; }
  finally { loading.value = false; }
});
</script>
