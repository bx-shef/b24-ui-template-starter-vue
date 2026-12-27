import { project } from './project.ts'

export function pageMeta(path: string) {
  const intake = path.replace(/\/$/, '') === '/mock-first'
  const canonical = intake ? '/mock-first' : '/'
  return {
    title: intake ? `Памятка приёмной · ${project.name}` : project.title,
    description: intake
      ? 'Учебная приёмная юридического бюро. Проверьте обращение, договор и сроки перед консультацией.'
      : project.description,
    url: project.siteUrl ? new URL(canonical, project.siteUrl).href : ''
  }
}
