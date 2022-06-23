import { createRouter, createWebHistory } from 'vue-router'

// import layout
import Main from "../layout/Main.vue"
import Restrict from "../layout/Restricted.vue"

// import view
import Login from "../views/login/Index.vue"
import Home from "../views/home/Index.vue"
import Settings from "../views/settings/Index.vue"
import Handler404 from "../views/error/404.vue"
import Calculator from "../views/test/Calculator.vue"

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    // 404
    path: '/:catchAll(.*)',
    name: '404 Notfound',
    component: Handler404,
  },
  {
    path: '/test',
    name: 'Test Page',
    component: Restrict,
    children: [
      {
        path: 'calculator',
        name: 'Calculator',
        component: Calculator,
      },
    ]
  },
  {
    path: '/',
    name: 'Main',
    component: Main,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
      },
      {
        path: 'settings',
        name: 'Settings',
        component: Settings,
      },
    ]
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
