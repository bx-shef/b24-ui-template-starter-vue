<script setup lang="ts">
import { starterIcons } from './utils/starterIcons'
import { useRouter } from 'vue-router'

const router = useRouter()
const items = [
  { label: 'Starter Vue', checked: true, type: 'checkbox' as const, onSelect: () => router.push('/') },
  { label: 'Dashboard Vue', to: 'https://dashboard-vue.templates.bx-shef.by/' },
  { label: 'Chat Vue', to: 'https://chat-vue.templates.bx-shef.by/' }
]
</script>

<template>
  <B24DropdownMenu v-slot="{ open }" :modal="false" :items="items" :content="{ align: 'start' }" size="xs">
    <B24Button
      label="Starter"
      aria-label="Starter — Шаблоны Vue"
      color="air-secondary"
      :trailing-icon="starterIcons.chevron"
      size="xs"
      class="truncate rounded-full font-semibold"
      :b24ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
    />
  </B24DropdownMenu>
</template>
