# Starter Vue · Битрикс24 UI

[![Starter Vue — готовый шаблон приложения](screenshots/readme-cover.webp)](https://starter-vue.templates.bx-shef.by/)

![Vue + Vite](https://img.shields.io/badge/Vue%20%2B%20Vite-TypeScript-4B3CD0) ![Node.js](https://img.shields.io/badge/Node.js-24-4B3CD0) [![MIT](https://img.shields.io/badge/license-MIT-4B3CD0)](LICENSE)

[Открыть демо](https://starter-vue.templates.bx-shef.by/) · [Мобильный экран](screenshots/mobile.png) · [Архитектура, MCP, Skills и промпт для адаптации](AGENTS.md) · [Исходный шаблон](https://github.com/nuxt-ui-templates/starter-vue/tree/8f4678d7fccdb78cf2282f4e6f85201eb76bc643)

```sh
git clone https://github.com/bx-shef/b24-ui-template-starter-vue.git
cd b24-ui-template-starter-vue
npm ci
npm run dev
```

Для запуска шаблона обязательных переменных окружения нет. 

Порт [Starter Vue от Nuxt UI](https://github.com/nuxt-ui-templates/starter-vue/tree/8f4678d7fccdb78cf2282f4e6f85201eb76bc643) на Vue, Vite и компоненты Bitrix24 UI. Главная повторяет структуру оригинала. В шапке можно выбрать шаблон, переключить тему и открыть исходники. За первым экраном идут шесть возможностей и блок начала разработки.

[Открыть демо](https://starter-vue.templates.bx-shef.by/) · [Установить Bitrix24 UI](https://b24-ui.bx-shef.by/docs/getting-started/installation/vue/)

## Что попробовать

На главной откройте инструкцию кнопкой «Начать работу» или перейдите к исходникам. В меню Starter доступны Vue Dashboard и Vue Chat. В меню «О шаблоне» сохранён [пример приёмной юридического бюро](https://starter-vue.templates.bx-shef.by/mock-first) с интерактивной памяткой.

## Запуск

Node.js 24, Vue и Vite, компоненты Bitrix24 UI. Для демо не нужны токены, портал или персональные данные.

```sh
npm ci
npm run dev
```

Проверка перед публикацией:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Для прямых ссылок на клиентские маршруты настройте возврат index.html.

## Предпросмотр

[Вся страница на компьютере](screenshots/desktop-full.png) · [Вся страница на телефоне](screenshots/mobile-full.png)

![Стартовый шаблон Vue](screenshots/desktop.png)

[Мобильный экран](screenshots/mobile.png) · [Описание для поисковых ассистентов](https://starter-vue.templates.bx-shef.by/llms.txt)

## Источники и другие примеры

[Исходный шаблон](https://github.com/nuxt-ui-templates/starter-vue/tree/8f4678d7fccdb78cf2282f4e6f85201eb76bc643) · [Исходный шаблон](https://github.com/bitrix24/starter-b24ui-vue/tree/817746bd9dc548f0fa27887fdf27d44430f05f2a)

[Классная комната](https://starter.templates.bx-shef.by/) · [Лавка заказов](https://dashboard.templates.bx-shef.by/) · [Контур мебели](https://dashboard-vue.templates.bx-shef.by/) · [Смена](https://docs.templates.bx-shef.by/) · [Форма дерева](https://landing.templates.bx-shef.by/) · [Маршрут](https://saas.templates.bx-shef.by/) · [Стол сервиса](https://chat.templates.bx-shef.by/) · [Методическая](https://chat-vue.templates.bx-shef.by/) · [Бригада](https://calendar.templates.bx-shef.by/) · [Практика](https://editor.templates.bx-shef.by/)

[UI](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Icons](https://b24-icons.bx-shef.by/)

## Сборка и статистика

Меню «О шаблоне» ведёт в каталог и к запуску GitHub Actions, собравшему образ. В самостоятельной копии значения берутся из `template-build.json`. В каталоге staging CI формирует этот файл перед сборкой.

Публичные идентификаторы счётчиков задаются переменными GitHub Actions `TEMPLATES_GA4_ID` и `TEMPLATES_METRIKA_ID`. В локальной копии им соответствуют поля `ga4` и `metrika` в `template-build.json`. Пустые значения отключают интеграции. Посетитель может включить сбор событий и отозвать согласие в меню «О шаблоне». Счётчики получают тип маршрута, название действия, идентификатор шаблона и SHA сборки. Поля форм, текст документов, параметры URL и идентификаторы диалогов исключены.
