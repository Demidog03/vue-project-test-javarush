import MainLayout from '@/layouts/MainLayout.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      redirect: { name: 'home' },
      children: [
        {
          path: 'home',
          name: 'home',
          component: () => import('@/pages/HomePage.vue'),
          meta: {
            title: 'Главная страница',
          }
        },
        {
          path: 'reactivity',
          name: 'reactivity',
          component: () => import('@/pages/ReactivityPage.vue'),
          meta: {
            title: 'Реактивность',
          }
        },
        {
          path: 'templates',
          name: 'templates',
          component: () => import('@/pages/TemplateDirectivesPage.vue'),
          meta: {
            title: 'Шаблон и директивы',
          }
        },
        {
          path: 'components',
          name: 'components',
          component: () => import('@/pages/ComponentSlotsPage.vue'),
          meta: {
            title: 'Компоненты и слоты',
          }
        },
        {
          path: 'pinia',
          name: 'pinia',
          component: () => import('@/pages/PiniaPage.vue'),
          meta: {
            title: 'Pinia',
          }
        }
      ]
    }
  ],
})

export default router
