<script setup lang="ts">
import StarterCodePanel from '../components/StarterCodePanel.vue'
import { starterIcons } from '../utils/starterIcons'
import { forkUrl, installGuide, sourceUrl } from '../utils/starterResources'

defineOptions({ name: 'StarterPage' })
</script>

<template>
  <div>
    <B24PageHero
      orientation="horizontal"
      :b24ui="{ container: 'lg:items-start lg:pb-10', wrapper: 'min-w-0' }"
      title="Стартовый шаблон Vue"
      description="Создавайте быстрые и доступные приложения на Vue с готовыми компонентами Bitrix24 UI."
      :links="[{
        label: 'Начать работу',
        to: installGuide,
        target: '_blank',
        icon: starterIcons.arrow,
        b24ui: { leadingIcon: 'order-last' },
        color: 'air-primary',
        size: 'xl'
      }, ...(forkUrl ? [{
        label: 'Создать форк',
        to: forkUrl,
        target: '_blank',
        icon: starterIcons.github,
        b24ui: { leadingIcon: 'size-5!' },
        size: 'xl' as const,
        color: 'air-secondary' as const
      }] : [])]"
    >
      <StarterCodePanel />
    </B24PageHero>

    <B24PageSection
      id="features"
      :b24ui="{ container: 'lg:py-8' }"
      title="Всё для современного приложения на Vue"
      description="Шаблон объединяет инструменты сборки и компоненты Bitrix24 UI, с которыми можно сразу приступить к разработке."
      :features="[{
        icon: starterIcons.rocket,
        title: 'Готовое окружение',
        description: 'TypeScript, ESLint, Tailwind CSS и Vite уже настроены.'
      }, {
        icon: starterIcons.palette,
        title: 'Единый дизайн',
        description: 'Светлая и тёмная темы, типографика и отступы следуют стилю Bitrix24 UI.'
      }, {
        icon: starterIcons.speed,
        title: 'Быстрая сборка',
        description: 'Vite обновляет модули во время разработки и оптимизирует код для публикации.'
      }, {
        icon: starterIcons.apps,
        title: 'Библиотека компонентов',
        description: 'Формы, навигация и элементы страниц поддерживают адаптивную вёрстку и управление с клавиатуры.'
      }, {
        icon: starterIcons.code,
        title: 'Удобная разработка',
        description: 'Компоненты подключаются автоматически. TypeScript проверяет свойства и события.'
      }, {
        icon: starterIcons.shield,
        title: 'Основа для роста',
        description: 'Vue 3 и Composition API помогают разделить интерфейс на страницы и переиспользуемые компоненты.'
      }]"
    />

    <B24PageSection :b24ui="{ container: 'lg:pt-8' }">
      <B24PageCTA
        :b24ui="{ container: 'lg:py-12' }"
        title="Готовы собрать своё приложение на Vue?"
        description="Откройте инструкцию по установке или возьмите исходный код за основу проекта."
        variant="tinted-alt"
        :links="[{
          label: 'Начать разработку',
          to: installGuide,
          target: '_blank',
          icon: starterIcons.arrow,
          b24ui: { leadingIcon: 'order-last' },
          color: 'air-primary'
        }, ...(sourceUrl ? [{
          label: 'Открыть на GitHub',
          class: 'starter-source-link',
          to: sourceUrl,
          target: '_blank',
          icon: starterIcons.github,
          color: 'air-secondary' as const
        }] : [])]"
      />
    </B24PageSection>
  </div>
</template>
