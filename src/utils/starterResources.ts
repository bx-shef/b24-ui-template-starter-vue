import { project } from './project'

const repository = project.repositoryUrl.replace(/\/$/, '')

export const installGuide = 'https://b24-ui.bx-shef.by/docs/getting-started/installation/vue/'
export const forkUrl = repository ? `${repository}/fork` : ''
export const sourceUrl = repository === 'https://github.com/bx-shef/b24-ui-template-starter-vue' ? `${repository}/tree/main` : repository
const checkoutCommands = [
  ...(repository ? [`git clone ${sourceUrl !== repository ? '--branch main ' : ''}${repository}.git`, `cd ${repository.split('/').at(-1)}`] : [])
]
const start = ['npm ci', 'npm run dev']

export const startupCommands = [...(sourceUrl !== repository ? checkoutCommands : []), ...start].join('\n')
export const homepageCommands = [...checkoutCommands, ...start].join('\n')
