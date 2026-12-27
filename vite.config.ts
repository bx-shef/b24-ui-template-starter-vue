import { defineConfig, type Connect } from 'vite'
import vue from '@vitejs/plugin-vue'
import { getIcons } from '@iconify/utils'
import { icons } from '@bxshefby/icons-json'
import { starterIcons } from './src/utils/starterIcons.ts'
import b24ui from '@bxshefby/b24ui-nuxt/vite'
import { pageMeta } from './src/utils/pageMeta.ts'
import { links, metadata, separatorIconName, structuredData } from './project-meta.ts'

const localIcons = [...Object.values(starterIcons).map(name => name.slice('bx24:'.length)), ...(separatorIconName ? [separatorIconName] : [])]

const serveIntake: Connect.NextHandleFunction = (req, _res, next) => {
  if ('url' in req && typeof req.url === 'string' && req.url.split('?')[0] === '/mock-first') req.url = '/mock-first/index.html'
  next()
}

export default defineConfig({
  build: { rolldownOptions: { input: ['index.html', 'mock-first/index.html'] } },
  define: {
    __STARTER_ICON_DATA__: JSON.stringify(getIcons(icons, localIcons))
  },
  plugins: [vue(), b24ui(), {
    name: 'starter-project-meta',
    configureServer(server) { server.middlewares.use(serveIntake) },
    configurePreviewServer(server) { server.middlewares.use(serveIntake) },
    transformIndexHtml(_html, ctx) {
      const page = pageMeta(ctx.path.replace(/index\.html$/, ''))
      return [
        { tag: 'title', children: page.title },
        { tag: 'meta', attrs: { name: 'description', content: page.description } },
        { tag: 'meta', attrs: { property: 'og:title', content: page.title } },
        { tag: 'meta', attrs: { property: 'og:description', content: page.description } },
        ...(page.url ? [
          { tag: 'meta', attrs: { property: 'og:url', content: page.url } },
          { tag: 'link', attrs: { rel: 'canonical', href: page.url } }
        ] : []),
        ...metadata.map(attrs => ({ tag: 'meta', attrs })),
        ...links.map(attrs => ({ tag: 'link', attrs })),
        ...(structuredData ? [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: structuredData }] : [])
      ].map(tag => ({ ...tag, injectTo: 'head' as const }))
    }
  }],
  resolve: { dedupe: ['vue', 'vue-router'] }
})
