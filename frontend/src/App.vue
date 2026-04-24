<template>
  <div>
    <Notification />
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
    <CartDrawer />
  </div>
</template>

<script setup>
import Notification from '@/components/common/Notification.vue';
import CartDrawer from '@/components/cart/CartDrawer.vue';
</script>
