# Карта проекта Starter Vue

Последняя сверка — 2026-12-28.

## Основной сценарий

Стартовая страница Vue и пример обработки обращения. Скопируйте промпт на вкладке «AI», проверьте содержимое буфера. Откройте меню шаблонов клавишей Enter и закройте Escape. В разделе /intake проверьте чек-лист обращения.

[Оригинал Nuxt UI для сравнения](https://github.com/nuxt-ui-templates/starter-vue/tree/8f4678d7fccdb78cf2282f4e6f85201eb76bc643) · [Публичное демо](https://starter-vue.templates.bx-shef.by/) · [Браузерная проверка](../tests/browser.cjs)

## Архитектура и зависимости

Vue 3 и Vite. [Маршруты](../src/pages/) и [компоненты](../src/components/) отвечают за интерфейс. [Статические файлы](../public/).

Используются `@bxshefby/b24ui-nuxt@3.2.0` и `@bxshefby/icons-json@0.7.2`. [Команды и зависимости](../package.json) · [Зафиксированные версии](../package-lock.json)

## Запуск и проверка

Потребуются Node.js 24 и npm. Для основного сценария не нужны внешние ключи.

В корне проекта выполните `npm ci`, затем `npm run dev`. Откройте адрес из терминала. Повторите основной сценарий при ширине 390 и 1440 px в обеих темах, проверьте фокус при работе с клавиатурой.

Остановите сервер разработки. Перед PR выполните проверки по порядку. Сборку PWA проверяйте отдельно от обычной сборки.

```sh
npm run lint
npm run typecheck
npm run build
```

Для просмотра сборки используйте `npm run preview`. Настройка браузера и запуск тестов описаны в [CI](../.github/workflows/verify.yml).

После проверки обычной сборки остановите предпросмотр. Выполните `npm run build:pwa` и раздайте содержимое `dist` отдельным статическим HTTP-сервером.

## Работа с репозиторием и выкладка

Создайте ветку от актуальной `main`. Следуйте [правилам проекта](../AGENTS.md), приложите результаты проверки к PR. После ревью и успешного CI изменения попадают в `main`.

[Template images](https://github.com/bx-shef/b24-ui/actions/workflows/template-images.yml) собирает демо из `main` по [каталогу](https://github.com/bx-shef/b24-ui/blob/main/docs/content/templates.yml). Сборка заменяет [локальную заготовку](../template-build.json). В [манифесте стенда](https://starter-vue.templates.bx-shef.by/template-build.json) сравните `sourceSha` с [последним коммитом](https://github.com/bx-shef/b24-ui-template-starter-vue/commits/main/). Поле `runId` указывает на запуск сборки в b24-ui. При расхождении проверьте [порядок выкладки](https://github.com/bx-shef/b24-ui/blob/main/deploy/templates/README.md). Обновлять SHA вручную не требуется.

## Открытые задачи

[Текущие задачи шаблона](https://github.com/bx-shef/b24-ui-template-starter-vue/issues?q=is%3Aissue+is%3Aopen) · [Открытые задачи библиотеки](https://github.com/bx-shef/b24-ui/issues?q=is%3Aissue+is%3Aopen)
