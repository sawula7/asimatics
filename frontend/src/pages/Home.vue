<template>
  <div>
    <NavBar />

    <!-- HERO -->
    <section class="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden">
      <!-- Animated background blobs -->
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full filter blur-3xl animate-pulse-slow pointer-events-none"></div>
      <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full filter blur-3xl animate-pulse-slow pointer-events-none" style="animation-delay: 1.5s;"></div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-600/15 border border-primary-500/30 text-primary-400 text-sm font-medium mb-6">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Free Shipping on Orders Over $50
          </div>
          <h1 class="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
            Never Lose<br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Internet</span><br />
            Again.
          </h1>
          <p class="text-slate-400 text-xl leading-relaxed mb-10 max-w-lg">
            Professional router power backup solutions. Keep your Wi-Fi running during power cuts — for homes, offices, and businesses.
          </p>
          <div class="flex flex-wrap gap-4">
            <RouterLink to="/products" class="btn-primary text-base px-8 py-4">
              Shop Now
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </RouterLink>
            <RouterLink to="/products?category=mini-ups" class="btn-secondary text-base px-8 py-4">View Mini UPS</RouterLink>
          </div>
          <!-- Stats -->
          <div class="flex flex-wrap gap-8 mt-12">
            <div v-for="stat in stats" :key="stat.label">
              <div class="text-3xl font-black text-white">{{ stat.value }}</div>
              <div class="text-slate-500 text-sm">{{ stat.label }}</div>
            </div>
          </div>
        </div>
        <!-- Hero visual -->
        <div class="hidden lg:flex items-center justify-center relative">
          <div class="relative w-80 h-80">
            <div class="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-accent-500/20 rounded-3xl border border-white/10 glow-blue animate-float"></div>
            <div class="absolute inset-4 flex items-center justify-center">
              <svg class="w-48 h-48 text-primary-400" viewBox="0 0 120 120" fill="none">
                <rect x="10" y="40" width="100" height="60" rx="8" fill="#1e213a" stroke="#3b82f6" stroke-width="2"/>
                <rect x="20" y="50" width="80" height="40" rx="4" fill="#151527"/>
                <circle cx="30" cy="70" r="5" fill="#3b82f6"/>
                <circle cx="50" cy="70" r="5" fill="#06b6d4"/>
                <circle cx="70" cy="70" r="5" fill="#3b82f6" opacity="0.5"/>
                <path d="M60 40V20" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 25L60 10L75 25" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="40" y="100" width="40" height="8" rx="2" fill="#1e213a" stroke="#3b82f6" stroke-width="1"/>
                <path d="M30 115h60" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
                <!-- Battery indicator -->
                <rect x="85" y="55" width="16" height="30" rx="3" fill="#0d0d1a" stroke="#3b82f6" stroke-width="1.5"/>
                <rect x="89" y="53" width="8" height="3" rx="1" fill="#3b82f6"/>
                <rect x="87" y="67" width="12" height="10" rx="1" fill="#22d3ee"/>
                <rect x="87" y="58" width="12" height="8" rx="1" fill="#3b82f6" opacity="0.4"/>
              </svg>
            </div>
          </div>
          <!-- Floating feature pills -->
          <div class="absolute top-4 right-0 px-3 py-2 card text-xs font-medium text-green-400 border-green-700/30 animate-float" style="animation-delay: 0.5s;">✓ 8h backup</div>
          <div class="absolute bottom-4 left-0 px-3 py-2 card text-xs font-medium text-accent-400 border-accent-500/20 animate-float" style="animation-delay: 1s;">⚡ Zero downtime</div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs animate-bounce">
        <span>Scroll</span>
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
      </div>
    </section>

    <!-- CHOOSE YOUR CATEGORY (like IESL "Choose Your Category") -->
    <section class="py-20 bg-dark-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2">Find Your Solution</p>
        <h2 class="section-title">Choose Your Category</h2>
        <p class="section-subtitle mx-auto mb-12">Select the right power backup solution for your internet setup</p>

        <div class="grid md:grid-cols-3 gap-6">
          <RouterLink v-for="cat in categories" :key="cat.slug" :to="`/products?category=${cat.slug}`"
            class="card p-8 text-left hover:border-primary-500/50 hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-3xl"
              :class="cat.bg">{{ cat.icon }}</div>
            <h3 class="text-xl font-bold text-white group-hover:text-primary-400 transition-colors mb-2">{{ cat.name }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ cat.desc }}</p>
            <ul class="space-y-1.5 mb-5">
              <li v-for="f in cat.features" :key="f" class="flex items-center gap-2 text-sm text-slate-300">
                <svg class="w-4 h-4 text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                {{ f }}
              </li>
            </ul>
            <span class="btn-primary text-sm py-2 px-4 inline-flex">Learn More →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section class="py-20 bg-dark-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-12">
          <div>
            <p class="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2">Our Range</p>
            <h2 class="section-title mb-0">Latest Products</h2>
          </div>
          <RouterLink to="/products" class="btn-secondary text-sm hidden sm:flex">View All</RouterLink>
        </div>
        <LoadingSpinner v-if="loadingProducts" />
        <div v-else class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard v-for="p in featuredProducts" :key="p.id" :product="p" />
        </div>
        <div class="text-center mt-8">
          <RouterLink to="/products" class="btn-primary sm:hidden inline-flex">View All Products</RouterLink>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="py-20 bg-dark-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2">Simple Setup</p>
        <h2 class="section-title">How It Works</h2>
        <p class="section-subtitle mx-auto mb-14">Get backup power for your router in 3 simple steps</p>

        <div class="grid md:grid-cols-3 gap-8 relative">
          <div class="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent"></div>
          <div v-for="(step, i) in steps" :key="step.title" class="relative card p-8 text-center group hover:border-primary-500/40 transition-all duration-300">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center mx-auto mb-5 text-white font-black text-xl shadow-lg shadow-primary-600/30">{{ i + 1 }}</div>
            <div class="text-4xl mb-4">{{ step.icon }}</div>
            <h3 class="text-lg font-bold text-white mb-2">{{ step.title }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- WHY US — Feature highlights -->
    <section class="py-20 bg-dark-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p class="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2">Why RouterPower</p>
            <h2 class="text-4xl font-black text-white mb-6">Built for <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Reliability</span></h2>
            <p class="text-slate-400 text-lg leading-relaxed mb-8">Every RouterPower Backup unit is engineered to automatically switch to battery within milliseconds of a power failure — so your internet never skips a beat.</p>
            <div class="space-y-4">
              <div v-for="feat in whyUs" :key="feat.title" class="flex gap-4">
                <div class="w-12 h-12 rounded-xl bg-primary-600/15 border border-primary-500/20 flex items-center justify-center shrink-0">
                  <span class="text-xl">{{ feat.icon }}</span>
                </div>
                <div>
                  <h4 class="text-white font-semibold mb-1">{{ feat.title }}</h4>
                  <p class="text-slate-400 text-sm">{{ feat.desc }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div v-for="stat in techStats" :key="stat.label" class="card p-6 text-center hover:border-primary-500/30 transition-all">
              <div class="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary-400 to-accent-400 mb-2">{{ stat.value }}</div>
              <div class="text-white font-semibold text-sm mb-1">{{ stat.label }}</div>
              <div class="text-slate-500 text-xs">{{ stat.sub }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="py-20 bg-dark-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2">Customer Reviews</p>
        <h2 class="section-title">What Our Customers Say</h2>
        <div class="grid md:grid-cols-3 gap-6 mt-12">
          <div v-for="t in testimonials" :key="t.name" class="card p-6 text-left hover:border-primary-500/20 transition-all">
            <div class="flex gap-1 mb-4">
              <svg v-for="s in 5" :key="s" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            </div>
            <p class="text-slate-300 text-sm leading-relaxed mb-4">"{{ t.text }}"</p>
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm">{{ t.name[0] }}</div>
              <div>
                <div class="text-white text-sm font-medium">{{ t.name }}</div>
                <div class="text-slate-500 text-xs">{{ t.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-20 bg-dark-900">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <p class="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2">FAQ</p>
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p class="section-subtitle">Find answers to common questions about RouterPower Backup</p>
        </div>
        <div class="space-y-3">
          <div v-for="(faq, i) in faqs" :key="i" class="card border border-white/5 overflow-hidden">
            <button @click="openFaq = openFaq === i ? null : i"
              class="w-full flex items-center justify-between p-5 text-left hover:bg-white/3 transition-colors">
              <span class="font-semibold text-white pr-4">{{ faq.q }}</span>
              <svg class="w-5 h-5 text-primary-400 shrink-0 transition-transform" :class="openFaq === i ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <Transition name="faq">
              <div v-if="openFaq === i" class="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">{{ faq.a }}</div>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- GET IN TOUCH / CTA -->
    <section class="py-20 bg-dark-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="card p-12 text-center relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-500/10 pointer-events-none"></div>
          <div class="relative">
            <h2 class="text-4xl font-black text-white mb-4">Ready to Stay Connected?</h2>
            <p class="text-slate-400 text-lg mb-8">Join thousands of customers who never lose internet during power cuts.</p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <RouterLink to="/products" class="btn-primary text-base px-8 py-4">Shop All Products</RouterLink>
              <a href="mailto:support@routerpower.com" class="btn-secondary text-base px-8 py-4">Contact Support</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import ProductCard from '@/components/product/ProductCard.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import api from '@/utils/api';

const loadingProducts = ref(true);
const featuredProducts = ref([]);
const openFaq = ref(null);

onMounted(async () => {
  try {
    const { data } = await api.get('/api/products?limit=4');
    featuredProducts.value = data.products;
  } finally {
    loadingProducts.value = false;
  }
});

const stats = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '8hrs', label: 'Max Backup Time' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '24/7', label: 'Support' },
];

const categories = [
  {
    slug: 'mini-ups',
    icon: '🔋',
    name: 'Mini UPS',
    bg: 'bg-primary-600/15',
    desc: 'Compact, portable power backup units specifically designed for routers, ONT devices, and access points.',
    features: ['Up to 8 hours backup', 'Plug & play setup', 'Universal 12V/9V/5V outputs', 'Compact design'],
  },
  {
    slug: 'desktop-ups',
    icon: '🖥️',
    name: 'Desktop UPS',
    bg: 'bg-accent-500/15',
    desc: 'Full-featured UPS systems for your complete home network — router, modem, switches, and more.',
    features: ['600VA–2000VA models', 'Line-interactive AVR', 'Multiple IEC outlets', 'LCD status display'],
  },
  {
    slug: 'accessories',
    icon: '🔌',
    name: 'Accessories',
    bg: 'bg-green-500/10',
    desc: 'Cables, adapters, and replacement batteries to keep your power backup system running perfectly.',
    features: ['Universal DC tips', 'Replacement batteries', 'Extension cables', 'Wall mounts'],
  },
];

const steps = [
  { icon: '🛒', title: 'Choose Your Backup', desc: 'Browse our range of Mini UPS and Desktop UPS units. Pick the one that matches your router and coverage needs.' },
  { icon: '📦', title: 'Plug In & Charge', desc: 'Connect your router to the RouterPower unit. It charges from mains and automatically powers your router when mains fails.' },
  { icon: '📶', title: 'Stay Connected', desc: 'Your internet stays on during outages. You\'re notified of low battery, and the unit recharges when power returns.' },
];

const whyUs = [
  { icon: '⚡', title: 'Instant Switchover', desc: 'Under 10ms failover time — your router never restarts during a power cut.' },
  { icon: '🛡️', title: 'Surge & Spike Protection', desc: 'Built-in protection against voltage spikes, surges, and over-discharge.' },
  { icon: '🌐', title: 'Universal Compatibility', desc: 'Works with TP-Link, Netgear, D-Link, PTCL, Huawei, Cisco, and more.' },
  { icon: '🔧', title: '2-Year Warranty', desc: 'All RouterPower units come with a full 2-year replacement warranty.' },
];

const techStats = [
  { value: '<10ms', label: 'Failover Time', sub: 'Near-instant switching' },
  { value: '8hrs', label: 'Max Backup', sub: 'On a single charge' },
  { value: '500+', label: 'Cycle Life', sub: 'Battery charge cycles' },
  { value: '99%', label: 'Compatibility', sub: 'Router models supported' },
];

const testimonials = [
  { name: 'Ahmed K.', role: 'Home User', text: 'My router stayed on for 6 hours straight during a load shedding. Absolutely worth every penny. Setup took 2 minutes.' },
  { name: 'Sarah M.', role: 'Small Business Owner', text: 'We run a bakery and rely on WhatsApp orders. RouterPower kept us online through 3 power cuts this week.' },
  { name: 'James T.', role: 'IT Manager', text: 'Deployed 15 units across our office network. Zero internet downtime in 6 months. The admin can monitor battery status too.' },
];

const faqs = [
  { q: 'Which routers are compatible with RouterPower Backup units?', a: 'RouterPower Backup units are compatible with virtually all home and office routers that use a 5V, 9V, or 12V DC power adapter, including TP-Link, Netgear, D-Link, Huawei, Asus, Linksys, PTCL, and more.' },
  { q: 'How long does the battery last on a single charge?', a: 'Backup time depends on your router\'s power consumption. A typical 12V/1A router will get 6–8 hours on the RouterGuard Pro 10400mAh. Low-power ONT devices can last even longer.' },
  { q: 'Does the unit need to be turned on manually when power fails?', a: 'No. RouterPower Backup units switch to battery automatically in under 10ms when mains power fails. Your router never even restarts.' },
  { q: 'Will the battery degrade over time?', a: 'All units use high-quality lithium cells rated for 500+ full charge cycles before noticeable capacity loss. With daily use, that\'s well over a year of reliable backup.' },
  { q: 'What is the return policy?', a: 'We offer a 30-day no-questions-asked return policy on all products. If you are not satisfied, contact support and we\'ll arrange a free return and full refund.' },
  { q: 'Do you offer bulk or business pricing?', a: 'Yes! We offer discounted pricing for orders of 5+ units. Contact our sales team at sales@routerpower.com for a custom quote.' },
];
</script>

<style scoped>
.faq-enter-active, .faq-leave-active { transition: all 0.2s ease; }
.faq-enter-from, .faq-leave-to { opacity: 0; max-height: 0; }
.faq-enter-to, .faq-leave-from { opacity: 1; max-height: 200px; }
</style>
