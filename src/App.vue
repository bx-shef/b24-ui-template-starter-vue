<script setup lang="ts">
import { watchEffect } from 'vue'
import { useColorMode } from '@bxshefby/b24ui-nuxt/composables/color-mode/useColorMode'
import { ru } from '@bxshefby/b24ui-nuxt/locale'
import GitHubIcon from '@bitrix24/b24icons-vue/social/GitHubIcon'
import Bitrix24Icon from '@bitrix24/b24icons-vue/common-service/Bitrix24Icon'
import TemplateTools from './components/TemplateTools.vue'
import TemplateMenu from './TemplateMenu.vue'
import { sourceUrl } from './utils/starterResources'
const colorMode = useColorMode()
watchEffect(() => {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colorMode.value === 'dark' ? '#18181b' : '#ffffff')
})
</script>

<template>
  <B24App :locale="ru">
    <B24Header :toggle="false">
      <template #left>
        <RouterLink to="/" class="shrink-0 rounded-md p-1 font-bold" aria-label="Bitrix24 UI — на главную">
          Bitrix24 UI
        </RouterLink>
        <TemplateMenu />
      </template>
      <template #right>
        <B24ColorModeButton />
        <B24Button :icon="GitHubIcon" color="air-tertiary-no-accent" aria-label="GitHub" :to="sourceUrl" target="_blank" />
      </template>
    </B24Header>

    <B24Main><RouterView /></B24Main>
    <B24Separator :icon="Bitrix24Icon" />

    <B24Footer>
      <template #left>
        <p class="text-sm">Создано с Bitrix24 UI · © {{ new Date().getFullYear() }}</p>
      </template>
      <template #right>
        <TemplateTools />
        <B24Button :icon="GitHubIcon" color="air-tertiary-no-accent" aria-label="GitHub" :to="sourceUrl" target="_blank" />
      </template>
    </B24Footer>
  </B24App>
</template>
