<script setup lang="ts">
import { computed } from 'vue'
import { project } from '../utils/project'
import TemplateTools from './TemplateTools.vue'
import { analyticsEnabled, analyticsServices, hasAnalytics, toggleAnalytics } from '../utils/templateRuntime'
import { sourceUrl } from '../utils/starterResources'

const columns = computed(() => project.footer.columns
  .map(column => ({
    ...column,
    lines: column.lines.filter(line => line.trim()),
    links: column.links.filter(link => link.label.trim() && link.href.trim())
  }))
  .filter(column => column.lines.length || column.links.length))
const hasActions = Boolean(project.showTemplateTools || project.repositoryUrl || hasAnalytics)
const hasCopyright = Boolean(project.footer.copyright.trim())
const visible = computed(() => columns.value.length > 0 || hasCopyright || hasActions)
</script>

<template>
  <B24Separator v-if="visible && project.footer.separatorIcon" :icon="project.footer.separatorIcon" />
  <B24Separator v-else-if="visible" />
  <footer v-if="visible" class="starter-footer">
    <B24Container class="starter-container">
      <div v-if="columns.length" class="grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-3">
        <section v-for="(column, index) in columns" :key="index" class="min-w-0 space-y-2 text-sm break-words">
          <h2 v-if="column.title" class="font-semibold">{{ column.title }}</h2>
          <p v-for="line in column.lines" :key="line">{{ line }}</p>
          <ul v-if="column.links.length" class="space-y-2">
            <li v-for="link in column.links" :key="link.href">
              <a :href="link.href" class="underline underline-offset-2">{{ link.label }}</a>
            </li>
          </ul>
        </section>
      </div>
      <div v-if="hasCopyright || hasActions" class="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
        <p v-if="hasCopyright">{{ project.footer.copyright }} · © {{ new Date().getFullYear() }}</p>
        <div v-if="hasActions" class="ml-auto flex items-center gap-2">
          <TemplateTools v-if="project.showTemplateTools" />
          <B24Button v-if="!project.showTemplateTools && hasAnalytics" color="air-tertiary-no-accent" size="sm" @click="toggleAnalytics">
            {{ analyticsEnabled ? 'Отключить статистику' : 'Разрешить статистику посещений (' + analyticsServices + ')' }}
          </B24Button>
          <B24Button v-if="project.repositoryUrl" icon="i-bx24-social-github" color="air-tertiary-no-accent" aria-label="GitHub" :to="sourceUrl" target="_blank" size="sm" />
        </div>
      </div>
    </B24Container>
  </footer>
</template>
