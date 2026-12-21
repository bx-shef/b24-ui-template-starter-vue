import build from '../../template-build.json'
import { project } from './project'

const repository = project.repositoryUrl.replace(/\/$/, '')
const revision = repository === 'https://github.com/bx-shef/b24-ui-template-starter-vue' && /^[a-f0-9]{40}$/.test(build.sourceSha) ? build.sourceSha : ''

export const installGuide = 'https://b24-ui.bx-shef.by/docs/getting-started/installation/vue/'
export const forkUrl = repository ? `${repository}/fork` : ''
export const sourceUrl = revision ? `${repository}/tree/${revision}` : repository
const checkoutCommands = [
  ...(repository ? [`git clone ${repository}.git`, `cd ${repository.split('/').at(-1)}`] : []),
  ...(revision ? [`git switch -c my-project ${revision}`] : [])
]
const start = ['npm ci', 'npm run dev']

export const startupCommands = [...(revision ? checkoutCommands : []), ...start].join('\n')
export const homepageCommands = [...checkoutCommands, ...start].join('\n')
