import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue'), meta: { publicDark: true } },
  { path: '/takimlar', component: () => import('./pages/public/TakimlarPage.vue'), meta: { publicDark: true } },
  { path: '/yonetim', component: () => import('./pages/public/YonetimPage.vue'), meta: { publicDark: true } },
  { path: '/ilerleme', component: () => import('./pages/public/IlerlemePage.vue'), meta: { publicDark: true } },
  { path: '/duyurular', component: () => import('./pages/public/DuyurularPage.vue'), meta: { publicDark: true } },
  { path: '/galeri', component: () => import('./pages/public/GaleriPage.vue'), meta: { publicDark: true } },
  { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue'), meta: { publicDark: true } }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

export default router
