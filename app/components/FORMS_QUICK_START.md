# Формы - Быстрый старт

## 1. Простая форма логина

```vue
<template>
  <AppForm
    :config="formConfig"
    v-model="formData"
    :is-submitting="isSubmitting"
    @submit="handleSubmit"
  />
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormConfig } from '~/types/form'

const isSubmitting = ref(false)

const formData = reactive({
  email: '',
  password: ''
})

const formConfig: FormConfig = {
  fields: [
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      placeholder: 'your@email.com',
      validation: [
        { type: 'required', message: 'Email обязателен' },
        { type: 'email', message: 'Неверный формат' }
      ]
    },
    {
      name: 'password',
      type: 'password',
      label: 'Пароль',
      validation: [
        { type: 'required', message: 'Пароль обязателен' }
      ]
    }
  ],
  submitLabel: 'Войти'
}

function handleSubmit(data: Record<string, any>) {
  isSubmitting.value = true

  api.login(data)
    .then(() => {
      navigateTo('/dashboard')
    })
    .finally(() => {
      isSubmitting.value = false
    })
}
</script>
```

## 2. Форма с разными типами полей

```ts
const formConfig: FormConfig = {
  fields: [
    // Текст
    {
      name: 'name',
      type: 'text',
      label: 'Имя'
    },

    // Число
    {
      name: 'age',
      type: 'number',
      label: 'Возраст',
      min: 18,
      max: 100
    },

    // Select
    {
      name: 'country',
      type: 'select',
      label: 'Страна',
      options: [
        { value: 'ru', label: 'Россия' },
        { value: 'us', label: 'США' }
      ]
    },

    // Radio
    {
      name: 'plan',
      type: 'radio',
      label: 'Тарифный план',
      options: [
        {
          value: 'free',
          label: 'Бесплатный',
          description: 'Базовые возможности'
        },
        {
          value: 'pro',
          label: 'Pro',
          description: 'Все возможности',
          badge: '999₽'
        }
      ]
    }
  ],
  submitLabel: 'Сохранить'
}
```

## 3. Многошаговая форма

```vue
<template>
  <AppMultiStepForm
    :config="formConfig"
    v-model="formData"
    @submit="handleSubmit"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { MultiStepFormConfig } from '~/types/multi-step-form'

const formData = reactive({
  email: '',
  password: '',
  name: ''
})

const formConfig: MultiStepFormConfig = {
  showProgress: true,
  allowBackNavigation: true,
  steps: [
    {
      title: 'Учетные данные',
      description: 'Создайте аккаунт',
      fields: [
        {
          name: 'email',
          type: 'email',
          label: 'Email',
          validation: [
            { type: 'required', message: 'Email обязателен' }
          ]
        },
        {
          name: 'password',
          type: 'password',
          label: 'Пароль',
          validation: [
            { type: 'required', message: 'Пароль обязателен' },
            { type: 'minLength', value: 6, message: 'Минимум 6 символов' }
          ]
        }
      ]
    },
    {
      title: 'Личные данные',
      description: 'Расскажите о себе',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Имя',
          validation: [
            { type: 'required', message: 'Имя обязательно' }
          ]
        }
      ]
    }
  ]
}

function handleSubmit(data: Record<string, any>) {
  console.log('Submitted:', data)
}
</script>
```

## 4. Валидация

### Все правила валидации

```ts
{
  name: 'username',
  type: 'text',
  validation: [
    // Обязательное поле
    { type: 'required', message: 'Обязательно' },

    // Email формат
    { type: 'email', message: 'Неверный email' },

    // Минимум/максимум для чисел
    { type: 'min', value: 18, message: 'Минимум 18' },
    { type: 'max', value: 100, message: 'Максимум 100' },

    // Длина строки
    { type: 'minLength', value: 3, message: 'Минимум 3 символа' },
    { type: 'maxLength', value: 50, message: 'Максимум 50 символов' },

    // Regex
    {
      type: 'pattern',
      value: '^[a-zA-Z0-9]+$',
      message: 'Только буквы и цифры'
    },

    // Своя функция
    {
      type: 'custom',
      message: 'Пароли не совпадают',
      validator: (value) => value === formData.password
    }
  ]
}
```

## 5. Обработка ошибок с сервера

```ts
const formRef = ref()

function handleSubmit(data: Record<string, any>) {
  api.register(data)
    .catch((err) => {
      // Установить ошибку для конкретного поля
      if (err.field === 'email') {
        formRef.value.setErrors({
          email: 'Email уже используется'
        })
      }
    })
}
```

```vue
<AppForm
  ref="formRef"
  :config="formConfig"
  @submit="handleSubmit"
/>
```

## 6. Условная видимость полей

```ts
{
  name: 'other_reason',
  type: 'text',
  label: 'Укажите причину',
  // Показывать только если выбрано 'other'
  visible: (formData) => formData.reason === 'other'
}
```

## Шпаргалка по типам полей

| Тип | Описание | Атрибуты |
|-----|----------|----------|
| `text` | Текстовое поле | - |
| `email` | Email | - |
| `password` | Пароль | - |
| `number` | Число | `min`, `max`, `step` |
| `tel` | Телефон | - |
| `url` | URL | - |
| `select` | Выпадающий список | `options` |
| `radio` | Radio buttons | `options` |
| `checkbox` | Чекбокс | - |
| `textarea` | Многострочный текст | - |
| `range` | Слайдер | `min`, `max`, `step` |
| `date` | Дата | - |

## Полная документация

См. `FORMS_SYSTEM.md` для подробной документации.
