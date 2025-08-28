import { createRouter, createWebHashHistory } from 'vue-router'
import { dynamicRoutes } from './routes'
import Home from '@/views/home/index.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: Home,
    },
    ...dynamicRoutes,
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/notFound/index.vue'),
    },
  ],
})

export default router
