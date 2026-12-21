import { ref } from 'vue'
import type { Router } from 'vue-router'
import build from '../../template-build.json'
import { project } from './project'

export { build }
export const analyticsEnabled = ref(false)
const useDemoAnalytics = project.showTemplateTools && !project.analytics.ga4 && !project.analytics.metrika
const configuredGa4 = useDemoAnalytics ? build.ga4 : project.analytics.ga4
const configuredMetrika = useDemoAnalytics ? build.metrika : project.analytics.metrika
const ga4 = /^G-[A-Z0-9]+$/.test(configuredGa4) ? configuredGa4 : ''
const metrika = /^[1-9][0-9]*$/.test(configuredMetrika) ? configuredMetrika : ''
export const hasAnalytics = Boolean(ga4 || metrika)
export const analyticsServices = [ga4 && 'GA4', metrika && 'Яндекс.Метрика'].filter(Boolean).join(' / ')
const preference = 'template:anonymous-analytics:v2'
const granted = `${ga4}:${metrika}:on`
const events = new Set(
  'template_open demo_lesson_flow_complete intake_check_complete prompt_preset_selected response_copied lesson_slot_selected inbox_thread_open order_open stage_filter job_open calendar_view_change appointment_saved editor_command draft_saved docs_search checklist_change article_source_open article_open next_article project_view demo_measure_request offer_segment_change select_package demo_lead_submit dispatch_stage_select pricing_cycle_change plan_select demo_signup_complete form_start'.split(
    ' '
  )
)
const routes = new Set(
  '/offers /pricing /customers /inbox /settings /settings/notifications /settings/members /settings/security /login /signup /blog /docs /changelog'.split(
    ' '
  )
)

function publicPath(path: string) {
  path = path.toLowerCase().replace(/\/$/, '') || '/'
  if (path === '/' || path === '/mock-first') return '/'
  if (routes.has(path)) return path
  const group = path.split('/')[1] || ''
  if (['day', 'week', 'month', 'year', 'chat', 'guide', 'docs', 'blog'].includes(group))
    return '/' + group
  return '/other'
}

let frame: HTMLIFrameElement | undefined
let port: MessagePort | undefined
let path = '/'
type Metric = { type: 'template-metric'; name: string; path: string }
let pending: Metric[] = []

function send(name: string) {
  if (!analyticsEnabled.value || !frame) return
  const message: Metric = { type: 'template-metric', name, path }
  if (port) port.postMessage(message)
  else pending.push(message)
}

function applyPreference(enabled: boolean) {
  analyticsEnabled.value = enabled && hasAnalytics
  frame?.remove()
  frame = undefined
  port?.close()
  port = undefined
  pending = []
  if (!analyticsEnabled.value) return
  frame = document.createElement('iframe')
  frame.sandbox.add('allow-scripts')
  frame.hidden = true
  frame.title = 'Анонимная статистика демо'
  frame.referrerPolicy = 'no-referrer'
  frame.src = '/template-metrics.html'
  document.body.append(frame)
  send('page_view')
}

export function toggleAnalytics() {
  const enabled = !analyticsEnabled.value
  try {
    localStorage.setItem(preference, enabled ? granted : 'off')
  } catch {
    /* Private browsing */
  }
  applyPreference(enabled)
}

export function installTemplateRuntime(router: Router) {
  path = publicPath(router.currentRoute.value.path)
  window.addEventListener('storage', event => {
    if (event.key === preference || event.key === null) {
      applyPreference(event.newValue === granted)
    }
  })
  window.addEventListener('message', (event) => {
    if (
      event.origin !== 'null' || port ||
      !frame ||
      event.source !== frame.contentWindow ||
      event.data !== 'template-ready'
    )
      return
    const channel = new MessageChannel()
    port = channel.port1
    frame.contentWindow?.postMessage(
      {
        type: 'template-init',
        ga4,
        metrika,
        template: build.template,
        sha: build.sha
      },
      '*',
      [channel.port2]
    )
    for (const message of pending) port.postMessage(message)
    pending = []
  })
  document.addEventListener('template-action', (event) => {
    const name = (event as CustomEvent).detail?.name
    if (events.has(name)) send(name)
  })
  router.afterEach((to, _from, failure) => {
    if (failure) return
    const next = publicPath(to.path)
    if (next === path) return
    path = next
    send('page_view')
  })
  try {
    applyPreference(localStorage.getItem(preference) === granted)
  } catch {
    /* Storage unavailable */
  }
}
