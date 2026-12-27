import config from '../../project.config.json' with { type: 'json' }

interface ProjectLink {
  label: string
  href: string
}

interface ProjectConfig {
  name: string
  title: string
  description: string
  siteUrl: string
  repositoryUrl: string
  logo: string
  documentationLabel: string
  documentation: ProjectLink[]
  showTemplateMenu: boolean
  showTemplateTools: boolean
  footer: {
    columns: { title: string, lines: string[], links: ProjectLink[] }[]
    copyright: string
    separatorIcon: string
  }
  analytics: { ga4: string, metrika: string }
  assets: { favicon: string, appleTouchIcon: string, ogImage: string, icon192: string, icon512: string }
  pwa: { shortName: string, themeColor: string, backgroundColor: string, offlineRoutes: string[] }
}

export const project: ProjectConfig = config
