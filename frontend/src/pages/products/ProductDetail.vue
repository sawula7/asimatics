<template>
  <div>
    <NavBar />
    <main class="min-h-screen bg-dark-900 pt-24 pb-20">
      <LoadingSpinner v-if="loading" />
      <div v-else-if="!product" class="text-center py-32">
        <p class="text-slate-500 text-lg">Product not found.</p>
        <RouterLink to="/products" class="btn-primary mt-4 inline-flex">Back to Shop</RouterLink>
      </div>
      <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav class="flex gap-2 text-sm text-slate-500 mb-8">
          <RouterLink to="/" class="hover:text-primary-400 transition-colors">Home</RouterLink>
          <span>/</span>
          <RouterLink to="/products" class="hover:text-primary-400 transition-colors">Shop</RouterLink>
          <span>/</span>
          <span class="text-slate-300">{{ product.name }}</span>
        </nav>

        <div class="grid lg:grid-cols-2 gap-12 mb-16">
          <!-- Images -->
          <div>
            <div class="card overflow-hidden aspect-square mb-4">
              <img :src="activeImage" :alt="product.name" class="w-full h-full object-cover" />
            </div>
            <div v-if="product.images.length > 1" class="flex gap-3">
              <button v-for="(img, i) in product.images" :key="i" @click="activeImage = img"
                class="w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors"
                :class="activeImage === img ? 'border-primary-500' : 'border-white/10'">
                <img :src="img" :alt="`Image ${i+1}`" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>

          <!-- Info -->
          <div>
            <div class="badge bg-primary-900/40 text-primary-400 border border-primary-700/30 mb-3">{{ product.category?.name }}</div>
            <h1 class="text-3xl font-black text-white mb-4">{{ product.name }}</h1>
            <div class="flex items-center gap-3 mb-6">
              <span class="text-4xl font-black text-white">${{ product.price.toFixed(2) }}</span>
              <span v-if="product.comparePrice" class="text-xl text-slate-500 line-through">${{ product.comparePrice.toFixed(2) }}</span>
              <span v-if="product.comparePrice" class="badge bg-green-900/50 text-green-400 border border-green-700/30 text-sm">
                Save {{ Math.round((1 - product.price / product.comparePrice) * 100) }}%
              </span>
            </div>
            <p class="text-slate-400 leading-relaxed mb-6">{{ product.description }}</p>

            <div class="flex items-center gap-2 mb-6">
              <span class="w-2 h-2 rounded-full" :class="product.stock > 0 ? 'bg-green-400' : 'bg-red-400'"></span>
              <span :class="product.stock > 0 ? 'text-green-400' : 'text-red-400'" class="text-sm font-medium">
                {{ product.stock > 0 ? `In Stock — ${product.stock} available` : 'Out of Stock' }}
              </span>
            </div>

            <div class="flex gap-4 mb-8">
              <div class="flex items-center border border-white/10 rounded-lg overflow-hidden">
                <button @click="qty = Math.max(1, qty - 1)" class="w-10 h-12 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-xl">−</button>
                <span class="w-10 text-center font-medium text-white">{{ qty }}</span>
                <button @click="qty = Math.min(product.stock, qty + 1)" class="w-10 h-12 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-xl">+</button>
              </div>
              <button @click="addToCart" :disabled="product.stock === 0" class="btn-primary flex-1">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 5.6"/></svg>
                Add to Cart
              </button>
            </div>

            <!-- Shipping badges -->
            <div class="flex flex-wrap gap-3">
              <div class="flex items-center gap-2 text-sm text-slate-400 bg-dark-700 px-3 py-2 rounded-lg border border-white/5">
                <svg class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Free shipping over $50
              </div>
              <div class="flex items-center gap-2 text-sm text-slate-400 bg-dark-700 px-3 py-2 rounded-lg border border-white/5">
                <svg class="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                30-day returns
              </div>
              <div class="flex items-center gap-2 text-sm text-slate-400 bg-dark-700 px-3 py-2 rounded-lg border border-white/5">
                <svg class="w-4 h-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                2-year warranty
              </div>
            </div>
          </div>
        </div>

        <!-- Specs -->
        <div class="card p-8">
          <h2 class="text-xl font-bold text-white mb-6">Technical Specifications</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div v-for="(val, key) in product.specs" :key="key" class="flex gap-3 p-4 bg-dark-600 rounded-xl border border-white/5">
              <div class="w-2 h-2 rounded-full bg-primary-500 shrink-0 mt-2"></div>
              <div>
                <div class="text-xs text-slate-500 capitalize mb-0.5">{{ key.replace(/([A-Z])/g, ' $1').trim() }}</div>
                <div class="text-white text-sm font-medium">{{ val }}</div>
              </div>
            </div>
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
import { useCartStore } from '@/stores/cart';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const route = useRoute();
const cart = useCartStore();
const notify = useNotificationStore();
const product = ref(null);
const loading = ref(true);
const activeImage = ref('');
const qty = ref(1);

onMounted(async () => {
  try {
    const { data } = await api.get(`/api/products/${route.params.slug}`);
    product.value = data;
    activeImage.value = data.images?.[0] || '';
    document.title = `${data.name} | RouterPower Backup`;
  } finally {
    loading.value = false;
  }
});

function addToCart() {
  cart.addItem(product.value, qty.value);
  cart.isOpen = true;
  notify.success(`${product.value.name} added to cart`);
}
</script>
