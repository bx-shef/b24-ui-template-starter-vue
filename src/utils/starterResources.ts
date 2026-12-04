import build from '../../template-build.json'

const repository = 'https://github.com/bx-shef/b24-ui-template-starter-vue'
const revision = /^[a-f0-9]{40}$/.test(build.sourceSha) ? build.sourceSha : ''

export const installGuide = 'https://b24-ui.bx-shef.by/docs/getting-started/installation/vue/'
export const forkUrl = `${repository}/fork`
export const sourceUrl = revision ? `${repository}/tree/${revision}` : repository
const checkoutCommands = revision
  ? [`git clone ${repository}.git`, 'cd b24-ui-template-starter-vue', `git switch -c my-project ${revision}`]
  : []

export const startupCommands = [...checkoutCommands, 'npm ci', 'npm run dev'].join('\n')
