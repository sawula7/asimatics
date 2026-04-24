<template>
  <div class="flex items-center justify-center" :class="fullPage ? 'min-h-screen' : 'py-16'">
    <div class="relative">
      <div class="w-12 h-12 border-4 border-dark-600 border-t-primary-500 rounded-full animate-spin"></div>
      <div class="absolute inset-0 w-12 h-12 border-4 border-transparent border-b-accent-500 rounded-full animate-spin" style="animation-direction: reverse; animation-duration: 0.8s;"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({ fullPage: { type: Boolean, default: false } });
</script>
