<template>
  <div>
    <NavBar />
    <main class="min-h-screen bg-dark-900 pt-24 pb-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-black text-white mb-8">Your Cart</h1>

        <div v-if="cart.items.length === 0" class="text-center py-24">
          <div class="text-6xl mb-6">🛒</div>
          <p class="text-slate-400 text-lg mb-8">Your cart is empty.</p>
          <RouterLink to="/products" class="btn-primary inline-flex">Continue Shopping</RouterLink>
        </div>

        <div v-else class="grid lg:grid-cols-3 gap-8">
          <!-- Items -->
          <div class="lg:col-span-2 space-y-4">
            <div v-for="item in cart.items" :key="item.id" class="card p-5 flex gap-5">
              <RouterLink :to="`/products/${item.slug}`" class="w-20 h-20 rounded-xl overflow-hidden bg-dark-600 shrink-0">
                <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
              </RouterLink>
              <div class="flex-1 min-w-0">
                <RouterLink :to="`/products/${item.slug}`" class="text-white font-semibold hover:text-primary-400 transition-colors line-clamp-2">{{ item.name }}</RouterLink>
                <div class="text-primary-400 font-bold mt-1">${{ item.price.toFixed(2) }}</div>
                <div class="flex items-center justify-between mt-3">
                  <div class="flex items-center border border-white/10 rounded-lg overflow-hidden">
                    <button @click="cart.updateQuantity(item.id, item.quantity - 1)" class="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors">−</button>
                    <span class="w-9 text-center text-sm font-medium text-white">{{ item.quantity }}</span>
                    <button @click="cart.updateQuantity(item.id, item.quantity + 1)" class="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors">+</button>
                  </div>
                  <div class="flex items-center gap-3">
                    <span class="text-white font-bold">${{ (item.price * item.quantity).toFixed(2) }}</span>
                    <button @click="cart.removeItem(item.id)" class="text-red-400 hover:text-red-300 transition-colors">
                      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Summary -->
          <div class="card p-6 h-fit">
            <h2 class="text-lg font-bold text-white mb-5">Order Summary</h2>
            <div class="space-y-3 text-sm mb-6">
              <div class="flex justify-between text-slate-400"><span>Subtotal ({{ cart.count }} items)</span><span class="text-white">${{ cart.subtotal.toFixed(2) }}</span></div>
              <div class="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span :class="cart.subtotal >= 50 ? 'text-green-400 font-medium' : 'text-white'">{{ cart.subtotal >= 50 ? 'FREE' : '$5.99' }}</span>
              </div>
              <div class="flex justify-between text-slate-400"><span>Tax (10%)</span><span class="text-white">${{ (cart.subtotal * 0.1).toFixed(2) }}</span></div>
              <div class="border-t border-white/10 pt-3 flex justify-between text-white font-bold text-base">
                <span>Total</span>
                <span>${{ ((cart.subtotal * 1.1) + (cart.subtotal >= 50 ? 0 : 5.99)).toFixed(2) }}</span>
              </div>
            </div>
            <div v-if="cart.subtotal < 50" class="bg-primary-900/20 border border-primary-700/30 rounded-lg p-3 text-xs text-primary-300 mb-5">
              Add ${{ (50 - cart.subtotal).toFixed(2) }} more for <strong>free shipping!</strong>
            </div>
            <RouterLink to="/checkout" class="btn-primary w-full justify-center">Proceed to Checkout</RouterLink>
            <RouterLink to="/products" class="btn-ghost w-full justify-center mt-3 text-sm">Continue Shopping</RouterLink>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import { useCartStore } from '@/stores/cart';
const cart = useCartStore();
</script>
