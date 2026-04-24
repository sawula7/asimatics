<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div v-if="cart.isOpen" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" @click="cart.isOpen = false" />
    </Transition>

    <!-- Drawer -->
    <Transition name="drawer">
      <div v-if="cart.isOpen" class="fixed right-0 top-0 bottom-0 w-full max-w-md bg-dark-800 border-l border-white/5 z-50 flex flex-col shadow-2xl">
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-white/5">
          <h2 class="text-lg font-bold text-white flex items-center gap-2">
            <svg class="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 5.6M7 13l-1.4 5.6m0 0h13.8M17 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-8 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/></svg>
            Cart <span class="text-primary-400">({{ cart.count }})</span>
          </h2>
          <button @click="cart.isOpen = false" class="btn-ghost p-1.5">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Items -->
        <div class="flex-1 overflow-y-auto p-6 space-y-4">
          <div v-if="cart.items.length === 0" class="text-center py-16">
            <svg class="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 5.6"/></svg>
            <p class="text-slate-400">Your cart is empty</p>
            <RouterLink to="/products" @click="cart.isOpen = false" class="btn-primary mt-4 text-sm inline-flex">Shop Now</RouterLink>
          </div>

          <div v-for="item in cart.items" :key="item.id" class="flex gap-4 p-4 card">
            <RouterLink :to="`/products/${item.slug}`" @click="cart.isOpen = false" class="shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-dark-600">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
            </RouterLink>
            <div class="flex-1 min-w-0">
              <RouterLink :to="`/products/${item.slug}`" @click="cart.isOpen = false" class="text-sm font-medium text-white hover:text-primary-400 line-clamp-2 transition-colors">{{ item.name }}</RouterLink>
              <p class="text-primary-400 font-semibold mt-1">${{ item.price.toFixed(2) }}</p>
              <div class="flex items-center justify-between mt-2">
                <div class="flex items-center border border-white/10 rounded-lg overflow-hidden">
                  <button @click="cart.updateQuantity(item.id, item.quantity - 1)" class="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-lg">−</button>
                  <span class="w-8 text-center text-sm font-medium text-white">{{ item.quantity }}</span>
                  <button @click="cart.updateQuantity(item.id, item.quantity + 1)" class="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-lg">+</button>
                </div>
                <button @click="cart.removeItem(item.id)" class="text-red-400 hover:text-red-300 transition-colors p-1">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div v-if="cart.items.length > 0" class="p-6 border-t border-white/5 space-y-4">
          <div class="flex justify-between text-sm text-slate-400">
            <span>Subtotal</span>
            <span class="text-white font-semibold">${{ cart.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-xs text-slate-500">
            <span>Shipping calculated at checkout</span>
            <span class="text-green-400" v-if="cart.subtotal >= 50">FREE SHIPPING</span>
          </div>
          <RouterLink to="/checkout" @click="cart.isOpen = false" class="btn-primary w-full justify-center">
            Checkout — ${{ cart.subtotal.toFixed(2) }}
          </RouterLink>
          <RouterLink to="/cart" @click="cart.isOpen = false" class="btn-secondary w-full justify-center text-sm py-2.5">View Cart</RouterLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useCartStore } from '@/stores/cart';
const cart = useCartStore();
</script>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
</style>
