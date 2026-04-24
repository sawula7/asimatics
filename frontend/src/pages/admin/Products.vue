<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-bold text-white">Products</h2>
        <p class="text-slate-500 text-sm mt-0.5">{{ total }} products total</p>
      </div>
      <button @click="openModal()" class="btn-primary text-sm py-2 px-4">+ Add Product</button>
    </div>

    <div class="card overflow-hidden">
      <div class="p-4 border-b border-white/5">
        <input v-model="search" type="text" class="input max-w-sm" placeholder="Search products..." />
      </div>
      <LoadingSpinner v-if="loading" />
      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-dark-700/50">
            <tr class="text-slate-500 text-left">
              <th class="py-3 px-4 font-medium">Product</th>
              <th class="py-3 px-4 font-medium">Category</th>
              <th class="py-3 px-4 font-medium">Price</th>
              <th class="py-3 px-4 font-medium">Stock</th>
              <th class="py-3 px-4 font-medium">Status</th>
              <th class="py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in products" :key="p.id" class="border-t border-white/5 hover:bg-white/2 transition-colors">
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg overflow-hidden bg-dark-600 shrink-0">
                    <img v-if="p.images?.[0]" :src="p.images[0]" :alt="p.name" class="w-full h-full object-cover" />
                  </div>
                  <div class="text-white font-medium">{{ p.name }}</div>
                </div>
              </td>
              <td class="py-3 px-4 text-slate-400">{{ p.category?.name }}</td>
              <td class="py-3 px-4 text-white font-semibold">${{ p.price.toFixed(2) }}</td>
              <td class="py-3 px-4">
                <span :class="p.stock > 0 ? 'text-green-400' : 'text-red-400'" class="font-medium">{{ p.stock }}</span>
              </td>
              <td class="py-3 px-4">
                <span class="badge" :class="p.isActive ? 'bg-green-900/40 text-green-400' : 'bg-red-900/40 text-red-400'">{{ p.isActive ? 'Active' : 'Inactive' }}</span>
              </td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button @click="openModal(p)" class="btn-ghost text-xs py-1 px-2">Edit</button>
                  <button @click="toggleActive(p)" class="btn-ghost text-xs py-1 px-2" :class="p.isActive ? 'text-red-400' : 'text-green-400'">{{ p.isActive ? 'Deactivate' : 'Activate' }}</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="pages > 1" class="flex gap-2 mt-4">
      <button v-for="p in pages" :key="p" @click="page = p" class="w-9 h-9 rounded-lg text-sm" :class="page === p ? 'bg-primary-600 text-white' : 'bg-dark-700 text-slate-400 hover:text-white'">{{ p }}</button>
    </div>

    <!-- Product Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" @click.self="showModal = false">
          <div class="card w-full max-w-2xl p-8 max-h-[90vh] overflow-y-auto">
            <h2 class="text-xl font-bold text-white mb-6">{{ editing ? 'Edit Product' : 'Add Product' }}</h2>
            <form @submit.prevent="handleSave" class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div class="col-span-2"><label class="label">Product Name</label><input v-model="form.name" class="input" required @input="autoSlug" /></div>
                <div class="col-span-2"><label class="label">Slug</label><input v-model="form.slug" class="input" required /></div>
                <div><label class="label">Price ($)</label><input v-model="form.price" type="number" step="0.01" min="0" class="input" required /></div>
                <div><label class="label">Compare Price ($)</label><input v-model="form.comparePrice" type="number" step="0.01" min="0" class="input" /></div>
                <div><label class="label">Stock</label><input v-model="form.stock" type="number" min="0" class="input" required /></div>
                <div><label class="label">Category</label>
                  <select v-model="form.categoryId" class="input" required>
                    <option value="">Select category</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                  </select>
                </div>
              </div>
              <div><label class="label">Description</label><textarea v-model="form.description" rows="4" class="input resize-none" required></textarea></div>
              <div><label class="label">Images (one URL per line)</label><textarea v-model="imagesText" rows="3" class="input resize-none" placeholder="https://..."></textarea></div>
              <label class="flex items-center gap-3 cursor-pointer">
                <input v-model="form.isActive" type="checkbox" class="w-4 h-4 rounded" />
                <span class="text-sm text-slate-300">Active (visible in shop)</span>
              </label>
              <div v-if="saveError" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ saveError }}</div>
              <div class="flex gap-3 pt-2">
                <button type="button" @click="showModal = false" class="btn-secondary flex-1">Cancel</button>
                <button type="submit" class="btn-primary flex-1" :disabled="saving">{{ saving ? 'Saving...' : 'Save Product' }}</button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>
  </AdminLayout>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import AdminLayout from '@/components/common/AdminLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const notify = useNotificationStore();
const products = ref([]);
const categories = ref([]);
const loading = ref(true);
const total = ref(0);
const pages = ref(1);
const page = ref(1);
const search = ref('');
const showModal = ref(false);
const editing = ref(null);
const saving = ref(false);
const saveError = ref('');
const imagesText = ref('');
const emptyForm = () => ({ name: '', slug: '', description: '', price: '', comparePrice: '', stock: 0, categoryId: '', isActive: true });
const form = ref(emptyForm());

let st;
watch(search, () => { clearTimeout(st); st = setTimeout(() => { page.value = 1; fetchProducts(); }, 400); });
watch(page, fetchProducts);

onMounted(() => { fetchProducts(); fetchCategories(); });

async function fetchProducts() {
  loading.value = true;
  try {
    const params = new URLSearchParams({ page: page.value, limit: 20 });
    if (search.value) params.set('search', search.value);
    const { data } = await api.get(`/api/admin/products?${params}`);
    products.value = data.products;
    total.value = data.total;
    pages.value = Math.ceil(data.total / 20);
  } finally { loading.value = false; }
}

async function fetchCategories() {
  const { data } = await api.get('/api/categories');
  categories.value = data;
}

function autoSlug() {
  if (!editing.value) form.value.slug = form.value.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function openModal(product = null) {
  editing.value = product?.id || null;
  form.value = product ? { ...product, price: product.price, comparePrice: product.comparePrice || '' } : emptyForm();
  imagesText.value = (product?.images || []).join('\n');
  saveError.value = '';
  showModal.value = true;
}

async function handleSave() {
  saveError.value = '';
  saving.value = true;
  const payload = { ...form.value, images: imagesText.value.split('\n').map(s => s.trim()).filter(Boolean), specs: form.value.specs || {} };
  try {
    if (editing.value) await api.put(`/api/admin/products/${editing.value}`, payload);
    else await api.post('/api/admin/products', payload);
    showModal.value = false;
    notify.success('Product saved');
    fetchProducts();
  } catch (e) {
    saveError.value = e.response?.data?.error || 'Failed to save product';
  } finally { saving.value = false; }
}

async function toggleActive(product) {
  await api.put(`/api/admin/products/${product.id}`, { ...product, isActive: !product.isActive });
  notify.success(`Product ${product.isActive ? 'deactivated' : 'activated'}`);
  fetchProducts();
}
</script>
