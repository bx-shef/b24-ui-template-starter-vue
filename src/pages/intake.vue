<script setup lang="ts">
import { starterIcons } from '../utils/starterIcons'
import { computed, ref } from 'vue'
import { installGuide, sourceUrl, startupCommands } from '../utils/starterResources'
defineOptions({ name: 'IntakePage' })

const checklist = [
  'Суть обращения и ожидаемый результат уточнены',
  'Договор и подтверждающие документы собраны',
  'Срок ответа и вопросы юристу отмечены'
]
const selected = ref<string[]>([])
const complete = computed(() => selected.value.length === checklist.length)
const handedOver = ref(false)
function confirmIntake() {
  if (!complete.value || handedOver.value) return
  handedOver.value = true
  document.dispatchEvent(
    new CustomEvent('template-action', { detail: { name: 'intake_check_complete' } })
  )
}
</script>

<template>
  <div>
    <B24PageHero
      :b24ui="{ container: 'py-14 sm:py-20 lg:py-28', title: 'mx-auto max-w-4xl text-balance max-[380px]:text-5xl' }"
      title="От запроса до первой консультации"
      description="Приёмная юридического бюро регистрирует обращение, собирает документы и согласует встречу."
      :links="[
        {
          label: 'Открыть памятку',
          to: '#intake',
          color: 'air-primary',
          icon: starterIcons.arrow
        },
        {
          label: 'Установка Bitrix24 UI в Vue',
          to: installGuide,
          target: '_blank',
          color: 'air-secondary'
        },
        ...(sourceUrl ? [{
          label: 'Открыть код',
          to: sourceUrl,
          target: '_blank',
          color: 'air-tertiary-no-accent' as const,
          icon: starterIcons.github
        }] : [])
      ]"
    />

    <B24PageSection
      id="intake"
      title="Первичный приём"
      description="Шесть шагов приёмной от первого звонка до передачи дела юристу."
      :features="[
        {
          icon: starterIcons.rocket,
          title: 'Принять обращение',
          description: 'Запишите имя и контакт доверителя в карточку обращения.'
        },
        {
          icon: starterIcons.palette,
          title: 'Описать вопрос',
          description: 'Уточните предмет спора и желаемый результат консультации.'
        },
        {
          icon: starterIcons.task,
          title: 'Проверить сроки',
          description: 'Отметьте дату заседания или срок ответа на претензию.'
        },
        {
          icon: starterIcons.apps,
          title: 'Собрать документы',
          description: 'Приложите договор, акты и переписку по делу.'
        },
        {
          icon: starterIcons.code,
          title: 'Назначить юриста',
          description: 'Выберите специалиста по профилю обращения.'
        },
        {
          icon: starterIcons.shield,
          title: 'Согласовать встречу',
          description: 'Подтвердите время и отправьте доверителю список документов.'
        }
      ]"
    />

    <B24PageSection>
      <B24PageCTA
        title="Карточка готова к консультации?"
        description="Проверьте учебное обращение по спору о качестве ремонта. Отметьте три пункта и передайте карточку юристу."
        variant="tinted-alt"
      >
        <template #body>
          <div class="mx-auto max-w-lg text-start">
            <B24CheckboxGroup
              v-model="selected"
              :items="checklist"
              :disabled="handedOver"
              legend="Памятка приёмной"
              :b24ui="{ legend: 'text-base font-semibold' }"
            />
            <p id="intake-progress" class="mt-3" role="status">
              {{
                handedOver
                  ? 'Карточка готова к передаче юристу.'
                  : complete
                    ? 'Все пункты проверены. Подтвердите готовность.'
                    : 'Проверено ' + selected.length + ' из ' + checklist.length + '. Чтобы продолжить, отметьте все пункты.'
              }}
            </p>
          </div>
        </template>
        <template #links>
          <B24Button
            color="air-primary"
            label="Подтвердить готовность"
            aria-describedby="intake-progress"
            :disabled="!complete || handedOver"
            @click="confirmIntake"
          />
          <B24Button
            color="air-secondary"
            class="starter-source-link"
            label="CRM в Битрикс24"
            to="https://www.bitrix24.ru/features/crm/"
          />
        </template>
      </B24PageCTA>
    </B24PageSection>

    <B24PageSection>
      <B24PageCTA
        title="Запустите шаблон локально"
        description="Для запуска нужны Node.js 24 и npm. Выполните команды в терминале. Для демо не нужен портал."
        variant="tinted-alt"
        :links="[
          {
            label: 'Установка Bitrix24 UI в Vue',
            to: installGuide,
            target: '_blank',
            color: 'air-primary'
          },
          ...(sourceUrl ? [{
            label: 'Исходный код шаблона',
            class: 'starter-source-link',
            to: sourceUrl,
            target: '_blank',
            color: 'air-secondary' as const,
            icon: starterIcons.github
          }] : [])
        ]"
      >
        <template #body>
          <pre
            class="mx-auto w-fit max-w-full whitespace-pre-wrap wrap-anywhere rounded-lg bg-(--ui-color-bg-content-secondary) px-4 py-3 text-left text-sm"
          ><code>{{ startupCommands }}</code></pre>
        </template>
      </B24PageCTA>
    </B24PageSection>
  </div>
</template>
