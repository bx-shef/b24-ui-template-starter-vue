import { installTemplateRuntime } from './utils/templateRuntime'
import './main.css'

import { createApp } from 'vue'
import { addCollection } from '@iconify/vue'
import { createRouter, createWebHistory } from 'vue-router'
import b24ui from '@bxshefby/b24ui-nuxt/vue-plugin'
import App from './App.vue'
import StarterPage from './pages/index.vue'

declare const __STARTER_ICON_DATA__: Parameters<typeof addCollection>[0]
addCollection(__STARTER_ICON_DATA__)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: StarterPage },
    { path: '/mock-first', component: () => import('./pages/intake.vue') },
    { path: '/:pathMatch(.*)*', component: () => import('./pages/not-found.vue') }
  ]
})

createApp(App).use(router).use(b24ui).mount('#app')

void router.isReady().then(() => installTemplateRuntime(router))
