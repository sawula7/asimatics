<template>
  <div>
    <NavBar />
    <main class="min-h-screen bg-dark-900 pt-24 pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="mb-10">
          <h1 class="text-4xl font-black text-white mb-2">Shop Router Power Backup</h1>
          <p class="text-slate-400">Find the perfect backup solution for your router and network setup.</p>
        </div>

        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Sidebar -->
          <aside class="lg:w-56 shrink-0">
            <div class="card p-5 sticky top-24">
              <h3 class="text-white font-semibold mb-4">Categories</h3>
              <div class="space-y-1">
                <button @click="selectedCategory = ''" class="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
                  :class="selectedCategory === '' ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'">
                  All Products
                </button>
                <button v-for="cat in filterCategories" :key="cat.slug" @click="selectedCategory = cat.slug"
                  class="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
                  :class="selectedCategory === cat.slug ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'">
                  {{ cat.icon }} {{ cat.name }}
                  <span class="text-xs ml-1 opacity-60">({{ cat._count?.products || 0 }})</span>
                </button>
              </div>
            </div>
          </aside>

          <!-- Products -->
          <div class="flex-1">
            <!-- Search & sort -->
            <div class="flex flex-col sm:flex-row gap-3 mb-6">
              <div class="relative flex-1">
                <input v-model="search" type="text" class="input pl-10" placeholder="Search products..." />
                <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>
              <span class="text-slate-500 text-sm self-center shrink-0">{{ total }} products</span>
            </div>

            <LoadingSpinner v-if="loading" />
            <div v-else-if="products.length === 0" class="text-center py-20">
              <p class="text-slate-500 text-lg">No products found.</p>
            </div>
            <div v-else class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <ProductCard v-for="p in products" :key="p.id" :product="p" />
            </div>

            <!-- Pagination -->
            <div v-if="pages > 1" class="flex justify-center gap-2 mt-10">
              <button v-for="p in pages" :key="p" @click="page = p"
                class="w-10 h-10 rounded-lg text-sm font-medium transition-colors"
                :class="page === p ? 'bg-primary-600 text-white' : 'bg-dark-700 text-slate-400 hover:text-white'">{{ p }}</button>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import ProductCard from '@/components/product/ProductCard.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import api from '@/utils/api';

const route = useRoute();
const router = useRouter();
const products = ref([]);
const filterCategories = ref([]);
const loading = ref(true);
const total = ref(0);
const pages = ref(1);
const page = ref(1);
const search = ref(route.query.search || '');
const selectedCategory = ref(route.query.category || '');

let searchTimer;
watch(search, () => { clearTimeout(searchTimer); searchTimer = setTimeout(fetchProducts, 400); page.value = 1; });
watch([selectedCategory, page], fetchProducts);

async function fetchProducts() {
  loading.value = true;
  try {
    const params = new URLSearchParams({ page: page.value, limit: 9 });
    if (search.value) params.set('search', search.value);
    if (selectedCategory.value) params.set('category', selectedCategory.value);
    const { data } = await api.get(`/api/products?${params}`);
    products.value = data.products;
    total.value = data.total;
    pages.value = data.pages;
  } finally {
    loading.value = false;
  }
}

async function fetchCategories() {
  const { data } = await api.get('/api/categories');
  filterCategories.value = data;
}

onMounted(() => { fetchProducts(); fetchCategories(); });
</script>
