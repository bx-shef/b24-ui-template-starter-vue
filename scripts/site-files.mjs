import { writeFile } from 'node:fs/promises'
import project from '../project.config.json' with { type: 'json' }

const canonical = project.siteUrl ? new URL('/', project.siteUrl).href : ''
const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const sitemap = canonical ? '  <url><loc>' + escapeXml(canonical) + '</loc></url>\n' : ''
await writeFile('public/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sitemap + '</urlset>\n')
await writeFile('public/robots.txt', 'User-agent: *\nAllow: /\n' + (canonical ? 'Sitemap: ' + new URL('sitemap.xml', canonical).href + '\n' : ''))
