<template>
  <footer class="bg-dark-800 border-t border-white/5 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <!-- Brand -->
        <div class="col-span-1 lg:col-span-1">
          <RouterLink to="/" class="flex items-center gap-2 mb-4">
            <div class="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span class="font-bold text-white text-lg">RouterPower <span class="text-primary-400">Backup</span></span>
          </RouterLink>
          <p class="text-slate-400 text-sm leading-relaxed">Keep your internet running 24/7. Professional router power backup solutions for homes and businesses.</p>
          <div class="flex gap-3 mt-4">
            <a href="#" class="w-8 h-8 rounded-lg bg-dark-600 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Facebook">
              <svg class="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" class="w-8 h-8 rounded-lg bg-dark-600 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Twitter">
              <svg class="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
            </a>
            <a href="#" class="w-8 h-8 rounded-lg bg-dark-600 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Instagram">
              <svg class="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        <!-- Shop -->
        <div>
          <h3 class="text-white font-semibold mb-4">Shop</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/products?category=mini-ups" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">Mini UPS</RouterLink></li>
            <li><RouterLink to="/products?category=desktop-ups" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">Desktop UPS</RouterLink></li>
            <li><RouterLink to="/products?category=accessories" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">Accessories</RouterLink></li>
            <li><RouterLink to="/products" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">All Products</RouterLink></li>
          </ul>
        </div>

        <!-- Account -->
        <div>
          <h3 class="text-white font-semibold mb-4">Account</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/auth/register" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">Create Account</RouterLink></li>
            <li><RouterLink to="/auth/login" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">Sign In</RouterLink></li>
            <li><RouterLink to="/buyer/orders" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">Track Orders</RouterLink></li>
            <li><RouterLink to="/buyer/addresses" class="text-slate-400 hover:text-primary-400 text-sm transition-colors">My Addresses</RouterLink></li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h3 class="text-white font-semibold mb-4">Support</h3>
          <ul class="space-y-2 text-sm text-slate-400">
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              support@routerpower.com
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              +1 (800) 555-0199
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Mon–Fri, 9am–6pm EST
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-slate-500 text-sm">© {{ new Date().getFullYear() }} RouterPower Backup. All rights reserved.</p>
        <div class="flex gap-4 text-sm text-slate-500">
          <a href="#" class="hover:text-slate-300 transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-slate-300 transition-colors">Terms of Service</a>
          <a href="#" class="hover:text-slate-300 transition-colors">Shipping Policy</a>
        </div>
      </div>
    </div>
  </footer>
</template>
