<template>
  <div class="card group overflow-hidden hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1 hover:glow-blue">
    <RouterLink :to="`/products/${product.slug}`" class="block overflow-hidden aspect-square bg-dark-600">
      <img v-if="product.images?.[0]" :src="product.images[0]" :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-16 h-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      </div>
    </RouterLink>
    <div class="p-5">
      <p class="text-xs text-primary-400 font-medium mb-1">{{ product.category?.name }}</p>
      <RouterLink :to="`/products/${product.slug}`">
        <h3 class="font-semibold text-white group-hover:text-primary-400 transition-colors line-clamp-2 mb-2">{{ product.name }}</h3>
      </RouterLink>
      <div class="flex items-center gap-2 mb-4">
        <span class="text-xl font-bold text-white">${{ product.price.toFixed(2) }}</span>
        <span v-if="product.comparePrice" class="text-sm text-slate-500 line-through">${{ product.comparePrice.toFixed(2) }}</span>
        <span v-if="product.comparePrice" class="badge bg-green-900/50 text-green-400 border border-green-700/30">
          Save {{ Math.round((1 - product.price / product.comparePrice) * 100) }}%
        </span>
      </div>
      <div class="flex items-center gap-2">
        <span :class="product.stock > 0 ? 'text-green-400' : 'text-red-400'" class="text-xs font-medium flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full" :class="product.stock > 0 ? 'bg-green-400' : 'bg-red-400'"></span>
          {{ product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock' }}
        </span>
      </div>
      <button @click.prevent="addToCart"
        :disabled="product.stock === 0"
        class="w-full btn-primary mt-4 text-sm py-2.5">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 5.6M7 13l-1.4 5.6m0 0h13.8"/></svg>
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart';
import { useNotificationStore } from '@/stores/notification';

const props = defineProps({ product: { type: Object, required: true } });
const cart = useCartStore();
const notify = useNotificationStore();

function addToCart() {
  cart.addItem(props.product);
  cart.isOpen = true;
  notify.success(`${props.product.name} added to cart`);
}
</script>
