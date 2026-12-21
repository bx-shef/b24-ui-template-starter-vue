<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { homepageCommands } from '../utils/starterResources'

const snippets = [
  { label: 'Быстрый старт', value: 'setup', code: homepageCommands },
  { label: 'Пример Vue', value: 'example', code: '<B24Button color="air-primary"\n  icon="i-bx24-outline-arrow-right-l"\n  label="Начать работу"\n/>' }
]

const status = ref('')
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let attempt = 0

function reset() {
  attempt += 1
  clearTimeout(timer)
  copied.value = false
  status.value = ''
}

onUnmounted(reset)

async function copy(code: string) {
  reset()
  const current = attempt
  try {
    await navigator.clipboard.writeText(code)
    if (current !== attempt) return
    copied.value = true
    status.value = 'Скопировано.'
    timer = setTimeout(reset, 2200)
  } catch {
    if (current !== attempt) return
    status.value = 'Выделите команды и скопируйте их вручную.'
  }
}
</script>

<template>
  <B24Card class="min-w-0" :b24ui="{ body: 'min-w-0' }">
    <B24Tabs
      :items="snippets"
      default-value="setup"
      variant="link"
      size="sm"
      @update:model-value="reset"
    >
      <template #content="{ item }">
        <pre class="w-full overflow-x-auto rounded-md bg-muted p-3 text-left font-mono text-sm text-label" tabindex="0"><code>{{ item.code }}</code></pre>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <B24Button
            color="air-secondary"
            :icon="copied ? 'i-bx24-outline-check-l' : 'i-bx24-outline-copy'"
            :label="copied ? 'Скопировано' : item.value === 'setup' ? 'Скопировать команды' : 'Скопировать пример'"
            @click="copy(item.code)"
          />
          <span v-if="status" role="status" :class="{ 'sr-only': copied }">{{ status }}</span>
        </div>
      </template>
    </B24Tabs>
  </B24Card>
</template>
