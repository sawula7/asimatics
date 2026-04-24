<template>
  <div>
    <NavBar />
    <main class="min-h-screen bg-dark-900 pt-24 pb-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-black text-white mb-8">Checkout</h1>

        <!-- Steps -->
        <div class="flex gap-2 mb-10">
          <div v-for="(step, i) in steps" :key="step" class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors"
              :class="currentStep > i ? 'bg-green-500 text-white' : currentStep === i ? 'bg-primary-600 text-white' : 'bg-dark-600 text-slate-500'">
              <svg v-if="currentStep > i" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              <span v-else>{{ i + 1 }}</span>
            </div>
            <span class="text-sm" :class="currentStep === i ? 'text-white font-medium' : 'text-slate-500'">{{ step }}</span>
            <svg v-if="i < steps.length - 1" class="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2">
            <!-- Step 1: Shipping -->
            <div v-if="currentStep === 0" class="card p-8">
              <h2 class="text-xl font-bold text-white mb-6">Shipping Address</h2>
              <div v-if="addresses.length > 0" class="space-y-3 mb-6">
                <div v-for="addr in addresses.filter(a => a.type === 'shipping' || a.type === undefined)" :key="addr.id"
                  @click="shippingAddressId = addr.id"
                  class="flex gap-4 p-4 rounded-xl border cursor-pointer transition-all"
                  :class="shippingAddressId === addr.id ? 'border-primary-500 bg-primary-500/5' : 'border-white/10 hover:border-white/20'">
                  <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors"
                    :class="shippingAddressId === addr.id ? 'border-primary-500 bg-primary-500' : 'border-slate-600'">
                    <div v-if="shippingAddressId === addr.id" class="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <div class="text-sm text-slate-300">
                    <div class="font-medium text-white">{{ addr.firstName }} {{ addr.lastName }}</div>
                    <div>{{ addr.address1 }}{{ addr.address2 ? ', ' + addr.address2 : '' }}</div>
                    <div>{{ addr.city }}, {{ addr.state }} {{ addr.postalCode }}, {{ addr.country }}</div>
                  </div>
                </div>
              </div>
              <AddressForm v-if="showNewShipping || addresses.length === 0" @save="saveNewShipping" :saving="savingAddr" />
              <button v-else @click="showNewShipping = true" class="btn-secondary text-sm mb-4 w-full">+ Use a Different Address</button>
              <button @click="currentStep = 1" :disabled="!shippingAddressId" class="btn-primary w-full mt-4">Continue to Billing →</button>
            </div>

            <!-- Step 2: Billing -->
            <div v-if="currentStep === 1" class="card p-8">
              <h2 class="text-xl font-bold text-white mb-6">Billing Address</h2>
              <label class="flex items-center gap-3 cursor-pointer mb-5">
                <input v-model="sameAsShipping" type="checkbox" class="w-4 h-4 rounded" />
                <span class="text-slate-300 text-sm">Same as shipping address</span>
              </label>
              <div v-if="!sameAsShipping">
                <div v-if="billingAddresses.length > 0" class="space-y-3 mb-6">
                  <div v-for="addr in billingAddresses" :key="addr.id"
                    @click="billingAddressId = addr.id"
                    class="flex gap-4 p-4 rounded-xl border cursor-pointer transition-all"
                    :class="billingAddressId === addr.id ? 'border-primary-500 bg-primary-500/5' : 'border-white/10 hover:border-white/20'">
                    <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5"
                      :class="billingAddressId === addr.id ? 'border-primary-500 bg-primary-500' : 'border-slate-600'">
                      <div v-if="billingAddressId === addr.id" class="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                    <div class="text-sm text-slate-300">
                      <div class="font-medium text-white">{{ addr.firstName }} {{ addr.lastName }}</div>
                      <div>{{ addr.address1 }}, {{ addr.city }}, {{ addr.country }}</div>
                    </div>
                  </div>
                </div>
                <AddressForm v-if="billingAddresses.length === 0" type="billing" @save="saveNewBilling" :saving="savingAddr" />
              </div>
              <div class="flex gap-3 mt-4">
                <button @click="currentStep = 0" class="btn-secondary flex-1">← Back</button>
                <button @click="currentStep = 2" :disabled="!effectiveBillingId" class="btn-primary flex-1">Review Order →</button>
              </div>
            </div>

            <!-- Step 3: Review -->
            <div v-if="currentStep === 2" class="card p-8">
              <h2 class="text-xl font-bold text-white mb-6">Review & Place Order</h2>
              <div v-for="item in cart.items" :key="item.id" class="flex justify-between py-3 border-b border-white/5">
                <span class="text-slate-300 text-sm">{{ item.name }} ×{{ item.quantity }}</span>
                <span class="text-white font-medium text-sm">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
              <div class="mt-5">
                <label class="label">Order Notes <span class="text-slate-500">(optional)</span></label>
                <textarea v-model="notes" rows="3" class="input resize-none" placeholder="Any special instructions..."></textarea>
              </div>
              <div v-if="orderError" class="p-3 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 text-sm mt-4">{{ orderError }}</div>
              <div class="flex gap-3 mt-6">
                <button @click="currentStep = 1" class="btn-secondary flex-1">← Back</button>
                <button @click="placeOrder" :disabled="placing" class="btn-primary flex-1">
                  <svg v-if="placing" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                  {{ placing ? 'Placing Order...' : 'Place Order' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Summary -->
          <div class="card p-6 h-fit">
            <h2 class="text-lg font-bold text-white mb-5">Order Summary</h2>
            <div v-for="item in cart.items" :key="item.id" class="flex justify-between text-sm py-2 border-b border-white/5">
              <span class="text-slate-400 truncate mr-2">{{ item.name }} ×{{ item.quantity }}</span>
              <span class="text-white shrink-0">${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div class="space-y-2 text-sm mt-4">
              <div class="flex justify-between text-slate-400"><span>Subtotal</span><span class="text-white">${{ cart.subtotal.toFixed(2) }}</span></div>
              <div class="flex justify-between text-slate-400"><span>Shipping</span><span :class="cart.subtotal >= 50 ? 'text-green-400' : 'text-white'">{{ cart.subtotal >= 50 ? 'FREE' : '$5.99' }}</span></div>
              <div class="flex justify-between text-slate-400"><span>Tax (10%)</span><span class="text-white">${{ (cart.subtotal * 0.1).toFixed(2) }}</span></div>
              <div class="border-t border-white/10 pt-3 flex justify-between text-white font-bold">
                <span>Total</span><span>${{ ((cart.subtotal * 1.1) + (cart.subtotal >= 50 ? 0 : 5.99)).toFixed(2) }}</span>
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
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import { useCartStore } from '@/stores/cart';
import { useNotificationStore } from '@/stores/notification';
import api from '@/utils/api';

const router = useRouter();
const cart = useCartStore();
const notify = useNotificationStore();
const currentStep = ref(0);
const steps = ['Shipping', 'Billing', 'Review'];
const addresses = ref([]);
const shippingAddressId = ref('');
const billingAddressId = ref('');
const sameAsShipping = ref(true);
const showNewShipping = ref(false);
const savingAddr = ref(false);
const notes = ref('');
const placing = ref(false);
const orderError = ref('');

const billingAddresses = computed(() => addresses.value.filter(a => a.type === 'billing'));
const effectiveBillingId = computed(() => sameAsShipping.value ? shippingAddressId.value : billingAddressId.value);

onMounted(async () => {
  const { data } = await api.get('/api/user/addresses');
  addresses.value = data;
  const def = data.find(a => a.isDefault) || data[0];
  if (def) shippingAddressId.value = def.id;
});

async function saveNewShipping(form) {
  savingAddr.value = true;
  try {
    const { data } = await api.post('/api/user/addresses', { ...form, type: 'shipping' });
    addresses.value.push(data);
    shippingAddressId.value = data.id;
    showNewShipping.value = false;
  } finally { savingAddr.value = false; }
}

async function saveNewBilling(form) {
  savingAddr.value = true;
  try {
    const { data } = await api.post('/api/user/addresses', { ...form, type: 'billing' });
    addresses.value.push(data);
    billingAddressId.value = data.id;
  } finally { savingAddr.value = false; }
}

async function placeOrder() {
  orderError.value = '';
  placing.value = true;
  try {
    const { data } = await api.post('/api/orders', {
      items: cart.items.map(i => ({ productId: i.id, quantity: i.quantity })),
      shippingAddressId: shippingAddressId.value,
      billingAddressId: effectiveBillingId.value,
      notes: notes.value,
    });
    cart.clear();
    notify.success('Order placed! Confirmation email sent.');
    router.push(`/order-confirmation/${data.id}`);
  } catch (e) {
    orderError.value = e.response?.data?.error || 'Failed to place order';
  } finally {
    placing.value = false;
  }
}

const AddressForm = {
  props: { saving: Boolean, type: { default: 'shipping' } },
  emits: ['save'],
  setup(props, { emit }) {
    const f = ref({ firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', postalCode: '', country: '', phone: '' });
    return { f, submit: () => emit('save', f.value) };
  },
  template: `<form @submit.prevent="submit" class="space-y-4 mb-4">
    <div class="grid grid-cols-2 gap-4">
      <div><label class="label">First Name</label><input v-model="f.firstName" class="input" required /></div>
      <div><label class="label">Last Name</label><input v-model="f.lastName" class="input" required /></div>
    </div>
    <div><label class="label">Address Line 1</label><input v-model="f.address1" class="input" required /></div>
    <div><label class="label">Address Line 2 <span class="text-slate-500">(optional)</span></label><input v-model="f.address2" class="input" /></div>
    <div class="grid grid-cols-2 gap-4">
      <div><label class="label">City</label><input v-model="f.city" class="input" required /></div>
      <div><label class="label">State</label><input v-model="f.state" class="input" required /></div>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div><label class="label">Postal Code</label><input v-model="f.postalCode" class="input" required /></div>
      <div><label class="label">Country</label><input v-model="f.country" class="input" required /></div>
    </div>
    <div><label class="label">Phone</label><input v-model="f.phone" type="tel" class="input" /></div>
    <button type="submit" class="btn-primary text-sm" :disabled="saving">{{ saving ? 'Saving...' : 'Save Address' }}</button>
  </form>`,
};
</script>
