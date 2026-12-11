<template>
  <B24Error
    :error="{ statusCode: 404, statusMessage: 'Страница не найдена', message: 'Проверьте адрес или вернитесь на главную.' }"
    :as="{ root: 'section' }"
    :clear="{ label: 'На главную', to: '/' }"
  />
</template>
