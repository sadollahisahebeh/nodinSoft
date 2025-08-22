import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/login.vue'),
    },
  ],
})
router.beforeEach((to, from, next) => {
  const userName = localStorage.getItem('userName')

  if (to.path === '/' && !userName) {
    next('/login')
  } else if (to.path === '/login' && userName) {
    next('/')
  } else {
    next()
  }
})
setInterval(() => {
  const userName = localStorage.getItem('userName')
  if (!userName && router.currentRoute.value.path !== '/login') {
    router.push('/login')
  }
}, 1000)

export default router
