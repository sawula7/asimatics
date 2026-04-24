<template>
  <BuyerLayout>
    <div>
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-2xl font-bold text-white">My Addresses</h1>
        <button @click="openModal()" class="btn-primary text-sm py-2 px-4">+ Add Address</button>
      </div>

      <LoadingSpinner v-if="loading" />
      <div v-else class="grid sm:grid-cols-2 gap-4">
        <div v-if="addresses.length === 0" class="sm:col-span-2 card p-10 text-center">
          <p class="text-slate-500 mb-4">No saved addresses yet.</p>
          <button @click="openModal()" class="btn-primary text-sm inline-flex">Add First Address</button>
        </div>
        <div v-for="addr in addresses" :key="addr.id" class="card p-6 hover:border-primary-500/20 transition-all">
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="badge" :class="addr.type === 'shipping' ? 'bg-primary-900/40 text-primary-400' : 'bg-accent-500/10 text-accent-400'">
                {{ addr.type }}
              </span>
              <span v-if="addr.isDefault" class="badge bg-green-900/40 text-green-400">Default</span>
            </div>
            <div class="flex gap-2">
              <button @click="openModal(addr)" class="btn-ghost text-xs py-1 px-2">Edit</button>
              <button @click="deleteAddress(addr.id)" class="text-red-400 hover:text-red-300 btn-ghost text-xs py-1 px-2">Delete</button>
            </div>
          </div>
          <div class="text-sm text-slate-300 space-y-0.5">
            <div class="font-medium text-white">{{ addr.firstName }} {{ addr.lastName }}</div>
            <div>{{ addr.address1 }}</div>
            <div v-if="addr.address2">{{ addr.address2 }}</div>
            <div>{{ addr.city }}, {{ addr.state }} {{ addr.postalCode }}</div>
            <div>{{ addr.country }}</div>
            <div v-if="addr.phone" class="text-slate-500">{{ addr.phone }}</div>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <Teleport to="body">
        <Transition name="fade">
          <div v-if="showModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" @click.self="showModal = false">
            <div class="card w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
              <h2 class="text-xl font-bold text-white mb-6">{{ editing ? 'Edit' : 'Add' }} Address</h2>
              <form @submit.prevent="handleSave" class="space-y-4">
                <div>
                  <label class="label">Address Type</label>
                  <select v-model="form.type" class="input">
                    <option value="shipping">Shipping</option>
                    <option value="billing">Billing</option>
                  </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div><label class="label">First Name</label><input v-model="form.firstName" class="input" required /></div>
                  <div><label class="label">Last Name</label><input v-model="form.lastName" class="input" required /></div>
                </div>
                <div><label class="label">Address Line 1</label><input v-model="form.address1" class="input" required /></div>
                <div><label class="label">Address Line 2 <span class="text-slate-500">(optional)</span></label><input v-model="form.address2" class="input" /></div>
                <div class="grid grid-cols-2 gap-4">
                  <div><label class="label">City</label><input v-model="form.city" class="input" required /></div>
                  <div><label class="label">State</label><input v-model="form.state" class="input" required /></div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div><label class="label">Postal Code</label><input v-model="form.postalCode" class="input" required /></div>
                  <div><label class="label">Country</label><input v-model="form.country" class="input" required /></div>
                </div>
                <div><label class="label">Phone <span class="text-slate-500">(optional)</span></label><input v-model="form.phone" type="tel" class="input" /></div>
                <label class="flex items-center gap-3 cursor-pointer">
                  <input v-model="form.isDefault" type="checkbox" class="w-4 h-4 rounded border-white/20 bg-dark-600 text-primary-500 focus:ring-primary-500" />
                  <span class="text-sm text-slate-300">Set as default address</span>
                </label>
                <div v-if="saveError" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm">{{ saveError }}</div>
                <div class="flex gap-3 pt-2">
                  <button type="button" @click="showModal = false" class="btn-secondary flex-1">Cancel</button>
                  <button type="submit" class="btn-primary flex-1" :disabled="saving">{{ saving ? 'Saving...' : 'Save Address' }}</button>
                </div>
              </form>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>
  </BuyerLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import BuyerLayout from '@/components/common/BuyerLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const notify = useNotificationStore();
const addresses = ref([]);
const loading = ref(true);
const showModal = ref(false);
const editing = ref(null);
const saving = ref(false);
const saveError = ref('');
const emptyForm = () => ({ type: 'shipping', firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', postalCode: '', country: '', phone: '', isDefault: false });
const form = ref(emptyForm());

onMounted(fetchAddresses);

async function fetchAddresses() {
  loading.value = true;
  try { const { data } = await api.get('/api/user/addresses'); addresses.value = data; }
  finally { loading.value = false; }
}

function openModal(addr = null) {
  editing.value = addr?.id || null;
  form.value = addr ? { ...addr } : emptyForm();
  saveError.value = '';
  showModal.value = true;
}

async function handleSave() {
  saveError.value = '';
  saving.value = true;
  try {
    if (editing.value) await api.put(`/api/user/addresses/${editing.value}`, form.value);
    else await api.post('/api/user/addresses', form.value);
    showModal.value = false;
    notify.success('Address saved');
    fetchAddresses();
  } catch (e) {
    saveError.value = e.response?.data?.error || 'Failed to save address';
  } finally {
    saving.value = false;
  }
}

async function deleteAddress(id) {
  if (!confirm('Delete this address?')) return;
  await api.delete(`/api/user/addresses/${id}`);
  notify.success('Address deleted');
  fetchAddresses();
}
</script>
