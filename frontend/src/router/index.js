import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes = [
  { path: '/', component: () => import('@/pages/Home.vue'), meta: { title: 'RouterPower Backup — Never Lose Internet Again' } },
  { path: '/products', component: () => import('@/pages/products/ProductList.vue'), meta: { title: 'Shop Router Power Backup Solutions' } },
  { path: '/products/:slug', component: () => import('@/pages/products/ProductDetail.vue') },
  { path: '/cart', component: () => import('@/pages/checkout/Cart.vue'), meta: { title: 'Your Cart' } },
  { path: '/checkout', component: () => import('@/pages/checkout/Checkout.vue'), meta: { requiresAuth: true, title: 'Checkout' } },
  { path: '/order-confirmation/:id', component: () => import('@/pages/checkout/OrderConfirmation.vue'), meta: { requiresAuth: true } },

  { path: '/auth/register', component: () => import('@/pages/auth/Register.vue'), meta: { guestOnly: true, title: 'Create Account' } },
  { path: '/auth/login', component: () => import('@/pages/auth/Login.vue'), meta: { guestOnly: true, title: 'Sign In' } },
  { path: '/auth/verify-email', component: () => import('@/pages/auth/VerifyEmail.vue'), meta: { title: 'Verify Email' } },
  { path: '/auth/forgot-password', component: () => import('@/pages/auth/ForgotPassword.vue'), meta: { guestOnly: true, title: 'Forgot Password' } },
  { path: '/auth/reset-password', component: () => import('@/pages/auth/ResetPassword.vue'), meta: { guestOnly: true, title: 'Reset Password' } },

  { path: '/buyer/dashboard', component: () => import('@/pages/buyer/Dashboard.vue'), meta: { requiresAuth: true, title: 'My Dashboard' } },
  { path: '/buyer/orders', component: () => import('@/pages/buyer/Orders.vue'), meta: { requiresAuth: true, title: 'My Orders' } },
  { path: '/buyer/orders/:id', component: () => import('@/pages/buyer/OrderDetail.vue'), meta: { requiresAuth: true } },
  { path: '/buyer/profile', component: () => import('@/pages/buyer/Profile.vue'), meta: { requiresAuth: true, title: 'My Profile' } },
  { path: '/buyer/addresses', component: () => import('@/pages/buyer/Addresses.vue'), meta: { requiresAuth: true, title: 'My Addresses' } },
  { path: '/buyer/change-password', component: () => import('@/pages/buyer/ChangePassword.vue'), meta: { requiresAuth: true, title: 'Change Password' } },

  { path: '/admin', redirect: '/admin/dashboard' },
  { path: '/admin/dashboard', component: () => import('@/pages/admin/Dashboard.vue'), meta: { requiresAdmin: true, title: 'Admin Dashboard' } },
  { path: '/admin/products', component: () => import('@/pages/admin/Products.vue'), meta: { requiresAdmin: true, title: 'Manage Products' } },
  { path: '/admin/orders', component: () => import('@/pages/admin/Orders.vue'), meta: { requiresAdmin: true, title: 'Manage Orders' } },
  { path: '/admin/users', component: () => import('@/pages/admin/Users.vue'), meta: { requiresAdmin: true, title: 'Manage Users' } },

  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.title) document.title = to.meta.title + ' | RouterPower';

  if (to.meta.requiresAdmin && !auth.isAdmin) return '/auth/login';
  if (to.meta.requiresAuth && !auth.isLoggedIn) return `/auth/login?redirect=${to.fullPath}`;
  if (to.meta.guestOnly && auth.isLoggedIn) return auth.isAdmin ? '/admin/dashboard' : '/buyer/dashboard';
});

export default router;
