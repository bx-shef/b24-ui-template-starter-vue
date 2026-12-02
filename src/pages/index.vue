<script setup lang="ts">
import GitHubIcon from '@bitrix24/b24icons-vue/social/GitHubIcon'
import RocketIcon from '@bitrix24/b24icons-vue/main/RocketIcon'
import PaletteIcon from '@bitrix24/b24icons-vue/outline/PaletteIcon'
import TaskIcon from '@bitrix24/b24icons-vue/button/TaskIcon'
import AppsIcon from '@bitrix24/b24icons-vue/solid/AppsIcon'
import CodeIcon from '@bitrix24/b24icons-vue/common-service/CodeIcon'
import ShieldCheckedIcon from '@bitrix24/b24icons-vue/outline/ShieldCheckedIcon'
import ArrowRightLIcon from '@bitrix24/b24icons-vue/outline/ArrowRightLIcon'
import { installGuide, sourceUrl } from '../utils/starterResources'

defineOptions({ name: 'StarterPage' })
</script>

<template>
  <div>
    <B24PageHero
      title="Стартовый шаблон Vue"
      description="Создавайте быстрые и доступные приложения на Vue с готовыми компонентами Bitrix24 UI."
      :links="[{
        label: 'Начать работу',
        to: installGuide,
        target: '_blank',
        icon: ArrowRightLIcon,
        b24ui: { leadingIcon: 'order-last' },
        color: 'air-primary',
        size: 'xl'
      }, {
        label: 'Использовать шаблон',
        to: sourceUrl,
        target: '_blank',
        icon: GitHubIcon,
        size: 'xl',
        color: 'air-secondary'
      }]"
    />

    <B24PageSection
      id="features"
      title="Всё для современного приложения на Vue"
      description="Шаблон объединяет инструменты сборки и компоненты Bitrix24 UI, с которыми можно сразу приступить к разработке."
      :features="[{
        icon: RocketIcon,
        title: 'Готовое окружение',
        description: 'TypeScript, ESLint, Tailwind CSS и Vite уже настроены.'
      }, {
        icon: PaletteIcon,
        title: 'Единый дизайн',
        description: 'Светлая и тёмная темы, типографика и отступы следуют стилю Bitrix24 UI.'
      }, {
        icon: TaskIcon,
        title: 'Быстрая сборка',
        description: 'Vite обновляет модули во время разработки и оптимизирует код для публикации.'
      }, {
        icon: AppsIcon,
        title: 'Библиотека компонентов',
        description: 'Формы, навигация и элементы страниц поддерживают адаптивную вёрстку и управление с клавиатуры.'
      }, {
        icon: CodeIcon,
        title: 'Удобная разработка',
        description: 'Компоненты подключаются автоматически. TypeScript проверяет свойства и события.'
      }, {
        icon: ShieldCheckedIcon,
        title: 'Основа для роста',
        description: 'Vue 3 и Composition API помогают разделить интерфейс на страницы и переиспользуемые компоненты.'
      }]"
    />

    <B24PageSection>
      <B24PageCTA
        title="Готовы собрать своё приложение на Vue?"
        description="Откройте инструкцию по установке или возьмите исходный код за основу проекта."
        variant="tinted-alt"
        :links="[{
          label: 'Начать разработку',
          to: installGuide,
          target: '_blank',
          icon: ArrowRightLIcon,
          b24ui: { leadingIcon: 'order-last' },
          color: 'air-primary'
        }, {
          label: 'Открыть на GitHub',
          to: sourceUrl,
          target: '_blank',
          icon: GitHubIcon,
          color: 'air-secondary'
        }]"
      />
    </B24PageSection>
  </div>
</template>
