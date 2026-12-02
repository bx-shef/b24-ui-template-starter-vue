import { installTemplateRuntime } from './utils/templateRuntime'
import './main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import b24ui from '@bxshefby/b24ui-nuxt/vue-plugin'
import App from './App.vue'
import StarterPage from './pages/index.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: StarterPage },
    { path: '/mock-first', component: () => import('./pages/intake.vue') }
  ]
})

createApp(App).use(router).use(b24ui).mount('#app')

void router.isReady().then(() => installTemplateRuntime(router))
