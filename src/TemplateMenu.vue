<script setup lang="ts">
const items = [
  { label: 'Starter Vue', to: '/', checked: true, type: 'checkbox' as const },
  { label: 'Dashboard Vue', to: 'https://dashboard-vue.templates.bx-shef.by/' },
  { label: 'Chat Vue', to: 'https://chat-vue.templates.bx-shef.by/' }
]
</script>

<template>
  <B24DropdownMenu v-slot="{ open }" :modal="false" :items="items" :content="{ align: 'start' }" size="xs">
    <B24Button
      label="Starter"
      aria-label="Шаблоны Vue"
      color="air-secondary"
      use-dropdown
      size="xs"
      class="truncate rounded-full font-semibold"
      :b24ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
    />
  </B24DropdownMenu>
</template>
