import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'));
  const isOpen = ref(false);

  const count = computed(() => items.value.reduce((s, i) => s + i.quantity, 0));
  const subtotal = computed(() => items.value.reduce((s, i) => s + i.price * i.quantity, 0));

  function persist() {
    localStorage.setItem('cart', JSON.stringify(items.value));
  }

  function addItem(product, quantity = 1) {
    const existing = items.value.find((i) => i.id === product.id);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock);
    } else {
      items.value.push({ id: product.id, name: product.name, price: product.price, image: product.images?.[0] || '', stock: product.stock, slug: product.slug, quantity });
    }
    persist();
  }

  function updateQuantity(id, quantity) {
    const item = items.value.find((i) => i.id === id);
    if (item) {
      if (quantity <= 0) removeItem(id);
      else item.quantity = Math.min(quantity, item.stock);
    }
    persist();
  }

  function removeItem(id) {
    items.value = items.value.filter((i) => i.id !== id);
    persist();
  }

  function clear() {
    items.value = [];
    persist();
  }

  return { items, isOpen, count, subtotal, addItem, updateQuantity, removeItem, clear };
});
