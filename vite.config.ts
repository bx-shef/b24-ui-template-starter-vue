import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { getIcons } from '@iconify/utils'
import { icons } from '@bxshefby/icons-json'
import { starterIcons } from './src/utils/starterIcons.ts'
import b24ui from '@bxshefby/b24ui-nuxt/vite'
import project from './project.config.json' with { type: 'json' }
import { links, metadata, separatorIconName, structuredData } from './project-meta.ts'

const localIcons = [...Object.values(starterIcons).map(name => name.slice('bx24:'.length)), ...(separatorIconName ? [separatorIconName] : [])]

export default defineConfig({
  define: {
    __STARTER_ICON_DATA__: JSON.stringify(getIcons(icons, localIcons))
  },
  plugins: [vue(), b24ui(), {
    name: 'starter-project-meta',
    transformIndexHtml() {
      return [
        { tag: 'title', children: project.title },
        ...metadata.map(attrs => ({ tag: 'meta', attrs })),
        ...links.map(attrs => ({ tag: 'link', attrs })),
        ...(structuredData ? [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: structuredData }] : [])
      ].map(tag => ({ ...tag, injectTo: 'head' as const }))
    }
  }],
  resolve: { dedupe: ['vue', 'vue-router'] }
})
