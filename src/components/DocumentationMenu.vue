<script setup lang="ts">
import { computed } from 'vue'
import { project } from '../utils/project'

const items = computed(() => project.documentation
  .filter(link => link.label.trim() && link.href.trim())
  .map(link => ({ label: link.label, to: link.href, target: '_blank' })))
</script>

<template>
  <B24DropdownMenu v-if="items.length" :items="items" :content="{ align: 'end' }">
    <B24Button icon="i-bx24-main-open-book" color="air-tertiary-no-accent" :aria-label="project.documentationLabel" size="sm">
      <span class="starter-header-label">{{ project.documentationLabel }}</span>
    </B24Button>
  </B24DropdownMenu>
</template>
