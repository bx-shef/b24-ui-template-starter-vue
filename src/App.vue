<script setup lang="ts">
import { sourceUrl } from './utils/starterResources'
import { ru } from '@bxshefby/b24ui-nuxt/locale'
import GitHubIcon from '@bitrix24/b24icons-vue/social/GitHubIcon'
import Bitrix24Icon from '@bitrix24/b24icons-vue/common-service/Bitrix24Icon'
import TemplateTools from './components/TemplateTools.vue'
import TemplateMenu from './TemplateMenu.vue'
</script>
<template>
  <B24App :locale="ru">
    <B24Header :toggle="false">
      <template #left
        ><RouterLink to="/" class="font-bold text-(--ui-color-base-1)">Дело и слово</RouterLink><TemplateMenu
      /></template>
      <template #right
        ><B24ColorModeButton /><B24Button
          :icon="GitHubIcon"
          color="air-tertiary-no-accent"
          aria-label="GitHub"
          :to="sourceUrl"
          target="_blank"
      /></template>
    </B24Header>
    <B24Main><RouterView /></B24Main>
    <B24Separator :icon="Bitrix24Icon" />
    <B24Footer>
      <template #left>Юридическое бюро · Демонстрационный пример</template>
      <template #right
        ><TemplateTools /><B24Button
          :icon="GitHubIcon"
          color="air-tertiary-no-accent"
          aria-label="GitHub"
          :to="sourceUrl"
          target="_blank"
      /></template>
    </B24Footer>
  </B24App>
</template>
