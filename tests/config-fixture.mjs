import { writeFile } from 'node:fs/promises'
import project from '../project.config.json' with { type: 'json' }

Object.assign(project, {
  name: 'Пример универсального приложения',
  title: 'Проверка пользовательской конфигурации',
  description: 'Описание проверочной конфигурации',
  siteUrl: 'https://example.org',
  repositoryUrl: '',
  logo: '/icon-192.png',
  documentationLabel: 'Документация проекта',
  documentation: [{ label: 'Справка проекта', href: 'https://example.org/docs' }],
  showTemplateMenu: false,
  showTemplateTools: false,
  footer: {
    columns: [
      { title: 'Тестовый разработчик', lines: ['Данные примера'], links: [{ label: 'Связаться', href: 'mailto:hello@example.org' }] },
      { title: 'Пустая колонка', lines: [], links: [] }
    ],
    copyright: 'Пример copyright',
    separatorIcon: 'i-bx24-outline-calendar'
  },
  analytics: { ga4: '', metrika: '123456789' }
})
await writeFile('project.config.json', JSON.stringify(project, null, 2) + '\n')
