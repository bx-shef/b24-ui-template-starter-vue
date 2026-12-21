import project from './project.config.json' with { type: 'json' }
import { icons } from '@bxshefby/icons-json'

const separator = project.footer.separatorIcon.match(/^(?:i-bx24-|bx24:)([a-z0-9-]+)$/)
export const separatorIconName = separator?.[1]
if (project.footer.separatorIcon && (!separatorIconName || !(icons.icons[separatorIconName] || icons.aliases?.[separatorIconName]))) {
  throw new Error('footer.separatorIcon must be a known B24 icon (i-bx24-… or bx24:…)')
}

const absolute = (path: string) => project.siteUrl ? new URL(path, project.siteUrl).href : path

export const canonical = project.siteUrl ? absolute('/') : ''
export const metadata = [
  { name: 'description', content: project.description },
  { name: 'theme-color', content: project.pwa.themeColor },
  { property: 'og:title', content: project.title },
  { property: 'og:description', content: project.description },
  { property: 'og:type', content: 'website' },
  { property: 'og:locale', content: 'ru_RU' },
  { property: 'og:site_name', content: project.name },
  ...(project.assets.ogImage ? [
    { property: 'og:image', content: absolute(project.assets.ogImage) },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: project.title },
    { name: 'twitter:card', content: 'summary_large_image' }
  ] : []),
  ...(canonical ? [{ property: 'og:url', content: canonical }] : [])
]

export const links = [
  ...(canonical ? [{ rel: 'canonical' as const, href: canonical }] : []),
  ...(project.assets.favicon ? [{ rel: 'icon' as const, href: project.assets.favicon }] : []),
  ...(project.assets.appleTouchIcon ? [{ rel: 'apple-touch-icon' as const, href: project.assets.appleTouchIcon }] : [])
]

export const structuredData = canonical ? JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: project.title,
  url: canonical,
  description: project.description,
  inLanguage: 'ru'
}).replace(/</g, '\\u003c') : ''
