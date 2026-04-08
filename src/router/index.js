import { createRouter, createWebHistory } from 'vue-router'

import Teachers from '../views/Teachers.vue'
import Home from '../views/Home.vue'
import AboutUs from '../views/AboutUs.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    alias :['/home','/index']
  },
   {
    path: '/AboutUs',
    name: 'AboutUs',
    component: AboutUs,
        meta: { hideHeaderOnMobile: true }

  },
  {
    path: '/teachers',
    name: 'Teachers',
    component: Teachers,
    meta: { hideHeaderOnMobile: true }
  }
 

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router