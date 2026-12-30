<script setup lang="ts">
import { watchEffect } from 'vue'
import { useColorMode } from '@bxshefby/b24ui-nuxt/composables/color-mode/useColorMode'
import { ru } from '@bxshefby/b24ui-nuxt/locale'
import DocumentationMenu from './components/DocumentationMenu.vue'
import ProjectFooter from './components/ProjectFooter.vue'
import TemplateMenu from './TemplateMenu.vue'
import { project } from './utils/project'
import { sourceUrl } from './utils/starterResources'

const colorMode = useColorMode()
watchEffect(() => {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colorMode.value === 'dark' ? '#18181b' : project.pwa.themeColor)
})
</script>

<template>
  <B24App :locale="ru">
    <B24Header :toggle="false" class="starter-header">
      <template #left>
        <RouterLink to="/" class="starter-brand" :aria-label="project.name + ' — на главную'">
          <img v-if="project.logo" :src="project.logo" alt="" class="size-6 object-contain">
          <B24Icon v-else name="i-bx24-common-service-bitrix24" aria-hidden="true" class="size-6" />
          <span>{{ project.name }}</span>
        </RouterLink>
        <TemplateMenu v-if="project.showTemplateMenu" />
      </template>
      <template #right>
        <DocumentationMenu />
        <B24ColorModeButton class="starter-theme-switch" size="sm" :label="colorMode.value === 'dark' ? 'Тёмная' : 'Светлая'" :aria-label="colorMode.value === 'dark' ? 'Тёмная — Переключить на светлую тему' : 'Светлая — Переключить на тёмную тему'" :b24ui="{ label: 'starter-header-label' }" />
        <B24Button v-if="project.repositoryUrl" icon="i-bx24-social-github" color="air-tertiary-no-accent" aria-label="GitHub" :to="sourceUrl" target="_blank" size="sm" />
      </template>
    </B24Header>
    <B24Main class="starter-main"><RouterView /></B24Main>
    <ProjectFooter />
  </B24App>
</template>
