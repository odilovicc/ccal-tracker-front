# Единая система форм

Документация по использованию unified form system в Fitness App.

## Обзор

Система предоставляет декларативный подход к созданию форм через конфигурацию, автоматическую валидацию и управление ошибками.

## Компоненты

### 1. AppForm
Основной компонент для простых форм.

### 2. AppMultiStepForm
Компонент для многошаговых форм с прогресс-баром.

---

## AppForm - Простые формы

### Базовое использование

```vue
<template>
  <AppForm
    :config="formConfig"
    v-model="formData"
    @submit="handleSubmit"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { FormConfig } from '~/types/form'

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
        { type: 'email', message: 'Неверный формат email' }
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
  ],
  submitLabel: 'Войти'
}

const handleSubmit = (data: Record<string, any>) => {
  console.log('Form submitted:', data)
}
</script>
```

### Props

| Prop | Type | Default | Описание |
|------|------|---------|----------|
| `config` | `FormConfig` | - | Конфигурация формы |
| `modelValue` | `Record<string, any>` | - | Данные формы (v-model) |
| `isSubmitting` | `boolean` | `false` | Состояние загрузки |

### Events

| Event | Payload | Описание |
|-------|---------|----------|
| `submit` | `Record<string, any>` | Вызывается при submit после успешной валидации |
| `cancel` | - | Вызывается при нажатии кнопки отмены |
| `update:modelValue` | `Record<string, any>` | Обновление данных формы |

### Exposed Methods

```ts
// Валидация формы вручную
const isValid = formRef.value.validate()

// Сброс формы
formRef.value.reset()

// Установка ошибок извне (например, с сервера)
formRef.value.setErrors({ email: 'Email уже используется' })
```

---

## AppMultiStepForm - Многошаговые формы

### Базовое использование

```vue
<template>
  <AppMultiStepForm
    :config="formConfig"
    v-model="formData"
    @submit="handleSubmit"
  >
    <!-- Дополнительный контент для шага 1 -->
    <template #step-0="{ formData }">
      <p>Дополнительная информация...</p>
    </template>
  </AppMultiStepForm>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { MultiStepFormConfig } from '~/types/multi-step-form'

const formData = reactive({
  name: '',
  email: '',
  age: null
})

const formConfig: MultiStepFormConfig = {
  showProgress: true,
  allowBackNavigation: true,
  steps: [
    {
      title: 'Шаг 1',
      description: 'Основная информация',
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
    },
    {
      title: 'Шаг 2',
      description: 'Дополнительная информация',
      fields: [
        {
          name: 'age',
          type: 'number',
          label: 'Возраст',
          min: 18,
          max: 100,
          validation: [
            { type: 'required', message: 'Возраст обязателен' }
          ]
        }
      ]
    }
  ]
}

const handleSubmit = (data: Record<string, any>) => {
  console.log('Form submitted:', data)
}
</script>
```

### Props

| Prop | Type | Default | Описание |
|------|------|---------|----------|
| `config` | `MultiStepFormConfig` | - | Конфигурация многошаговой формы |
| `modelValue` | `Record<string, any>` | - | Данные формы (v-model) |
| `isSubmitting` | `boolean` | `false` | Состояние загрузки |

### Events

| Event | Payload | Описание |
|-------|---------|----------|
| `submit` | `Record<string, any>` | Вызывается после завершения последнего шага |
| `step-change` | `number` | Вызывается при смене шага |

### Slots

```vue
<!-- Слот для каждого шага (индекс начинается с 0) -->
<template #step-0="{ formData }">
  <div>Дополнительный контент для шага 1</div>
</template>

<template #step-1="{ formData }">
  <div>BMI: {{ calculateBMI(formData) }}</div>
</template>
```

---

## Типы полей

### Text Input
```ts
{
  name: 'username',
  type: 'text',
  label: 'Имя пользователя',
  placeholder: 'john_doe',
  validation: [
    { type: 'required', message: 'Обязательное поле' },
    { type: 'minLength', value: 3, message: 'Минимум 3 символа' }
  ]
}
```

### Email
```ts
{
  name: 'email',
  type: 'email',
  label: 'Email',
  placeholder: 'your@email.com',
  validation: [
    { type: 'required', message: 'Email обязателен' },
    { type: 'email', message: 'Неверный формат' }
  ]
}
```

### Password
```ts
{
  name: 'password',
  type: 'password',
  label: 'Пароль',
  validation: [
    { type: 'required', message: 'Пароль обязателен' },
    { type: 'minLength', value: 8, message: 'Минимум 8 символов' }
  ]
}
```

### Number
```ts
{
  name: 'age',
  type: 'number',
  label: 'Возраст',
  min: 18,
  max: 100,
  step: 1,
  validation: [
    { type: 'required', message: 'Возраст обязателен' },
    { type: 'min', value: 18, message: 'Минимум 18 лет' },
    { type: 'max', value: 100, message: 'Максимум 100 лет' }
  ]
}
```

### Select
```ts
{
  name: 'gender',
  type: 'select',
  label: 'Пол',
  placeholder: 'Выберите',
  options: [
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' }
  ],
  validation: [
    { type: 'required', message: 'Выберите пол' }
  ]
}
```

### Radio Group
```ts
{
  name: 'goal',
  type: 'radio',
  label: 'Ваша цель',
  options: [
    {
      value: 'lose_weight',
      label: 'Похудеть',
      description: 'Снижение веса',
      badge: '-500 ккал'
    },
    {
      value: 'gain_muscle',
      label: 'Набрать массу',
      description: 'Увеличение мышечной массы',
      badge: '+300 ккал'
    }
  ],
  validation: [
    { type: 'required', message: 'Выберите цель' }
  ]
}
```

### Textarea
```ts
{
  name: 'bio',
  type: 'textarea',
  label: 'О себе',
  placeholder: 'Расскажите о себе...',
  validation: [
    { type: 'maxLength', value: 500, message: 'Максимум 500 символов' }
  ]
}
```

### Range
```ts
{
  name: 'intensity',
  type: 'range',
  label: 'Интенсивность',
  min: 1,
  max: 10,
  step: 1,
  defaultValue: 5
}
```

### Checkbox
```ts
{
  name: 'agree',
  type: 'checkbox',
  label: 'Согласен с условиями',
  validation: [
    {
      type: 'custom',
      message: 'Необходимо согласие',
      validator: (value) => value === true
    }
  ]
}
```

### Date
```ts
{
  name: 'birthdate',
  type: 'date',
  label: 'Дата рождения',
  validation: [
    { type: 'required', message: 'Дата обязательна' }
  ]
}
```

---

## Валидация

### Встроенные правила

#### required
```ts
{ type: 'required', message: 'Обязательное поле' }
```

#### email
```ts
{ type: 'email', message: 'Неверный формат email' }
```

#### min (для чисел)
```ts
{ type: 'min', value: 18, message: 'Минимум 18' }
```

#### max (для чисел)
```ts
{ type: 'max', value: 100, message: 'Максимум 100' }
```

#### minLength (для строк)
```ts
{ type: 'minLength', value: 6, message: 'Минимум 6 символов' }
```

#### maxLength (для строк)
```ts
{ type: 'maxLength', value: 50, message: 'Максимум 50 символов' }
```

#### pattern (regex)
```ts
{
  type: 'pattern',
  value: '^[a-zA-Z0-9_]+$',
  message: 'Только буквы, цифры и подчеркивание'
}
```

#### custom (пользовательская функция)
```ts
{
  type: 'custom',
  message: 'Пароли не совпадают',
  validator: (value) => value === formData.password
}
```

### Множественные правила

```ts
{
  name: 'password',
  type: 'password',
  validation: [
    { type: 'required', message: 'Пароль обязателен' },
    { type: 'minLength', value: 8, message: 'Минимум 8 символов' },
    { type: 'maxLength', value: 50, message: 'Максимум 50 символов' },
    {
      type: 'pattern',
      value: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)',
      message: 'Должен содержать заглавную букву, строчную и цифру'
    }
  ]
}
```

---

## Конфигурация FormConfig

```ts
interface FormConfig {
  fields: FormField[]           // Массив полей
  submitLabel?: string          // Текст кнопки submit (по умолчанию "Отправить")
  showCancelButton?: boolean    // Показать кнопку отмены
  cancelLabel?: string          // Текст кнопки отмены
  spacing?: 'compact' | 'normal' | 'relaxed'  // Отступы между полями
}
```

### Примеры spacing

```ts
// Компактный (12px между полями)
{ spacing: 'compact' }

// Обычный (16px между полями) - по умолчанию
{ spacing: 'normal' }

// Расслабленный (20px между полями)
{ spacing: 'relaxed' }
```

---

## Продвинутые примеры

### Условная видимость полей

```ts
{
  name: 'other_goal',
  type: 'text',
  label: 'Опишите вашу цель',
  visible: (formData) => formData.goal === 'other'
}
```

### Обработка ошибок с сервера

```ts
const formRef = ref()

const handleSubmit = (data: Record<string, any>) => {
  api.register(data)
    .then(() => {
      success('Успешно!')
    })
    .catch((err) => {
      // Установка ошибок для конкретных полей
      if (err.field === 'email') {
        formRef.value.setErrors({
          email: 'Email уже используется'
        })
      }
    })
}
```

### Загрузка состояния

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
const isSubmitting = ref(false)

const handleSubmit = async (data: Record<string, any>) => {
  isSubmitting.value = true
  try {
    await api.submit(data)
  } finally {
    isSubmitting.value = false
  }
}
</script>
```

### Форма с кнопкой отмены

```ts
const formConfig: FormConfig = {
  fields: [...],
  submitLabel: 'Сохранить',
  showCancelButton: true,
  cancelLabel: 'Отмена'
}
```

```vue
<AppForm
  :config="formConfig"
  @submit="handleSubmit"
  @cancel="handleCancel"
/>
```

---

## Лучшие практики

### 1. Используйте TypeScript типы
```ts
import type { FormConfig } from '~/types/form'

const formConfig: FormConfig = { ... }
```

### 2. Выносите конфигурацию в отдельные файлы для больших форм
```ts
// ~/config/forms/registration.ts
export const registrationFormConfig: MultiStepFormConfig = { ... }
```

### 3. Переиспользуйте валидацию
```ts
// ~/config/validation/rules.ts
export const emailValidation = [
  { type: 'required', message: 'Email обязателен' },
  { type: 'email', message: 'Неверный формат email' }
]
```

### 4. Используйте computed для динамических опций
```ts
const ageOptions = computed(() => {
  return Array.from({ length: 83 }, (_, i) => ({
    value: i + 18,
    label: `${i + 18} лет`
  }))
})

const formConfig: FormConfig = {
  fields: [
    {
      name: 'age',
      type: 'select',
      options: ageOptions.value
    }
  ]
}
```

### 5. Валидация на blur
Валидация автоматически происходит:
- При blur поля
- При submit формы
- При переходе на следующий шаг (для MultiStepForm)

---

## Миграция существующих форм

### До (старый подход):
```vue
<form @submit.prevent="handleSubmit">
  <UiInput
    v-model="form.email"
    label="Email"
    :error="errors.email"
  />
  <UiInput
    v-model="form.password"
    type="password"
    label="Пароль"
    :error="errors.password"
  />
  <UiButton type="submit">Войти</UiButton>
</form>

<script setup>
const form = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '' })

function handleSubmit() {
  // Ручная валидация...
  if (!form.email) {
    errors.email = 'Email обязателен'
    return
  }
  // ...
}
</script>
```

### После (новый подход):
```vue
<AppForm
  :config="formConfig"
  v-model="formData"
  @submit="handleSubmit"
/>

<script setup lang="ts">
import type { FormConfig } from '~/types/form'

const formData = reactive({ email: '', password: '' })

const formConfig: FormConfig = {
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
        { type: 'required', message: 'Пароль обязателен' }
      ]
    }
  ],
  submitLabel: 'Войти'
}

function handleSubmit(data: Record<string, any>) {
  // Данные уже валидированы!
  api.login(data)
}
</script>
```

---

## Заключение

Единая система форм обеспечивает:
- ✅ Декларативное описание форм
- ✅ Автоматическую валидацию
- ✅ Единообразный UI
- ✅ Меньше кода
- ✅ Легкое тестирование
- ✅ Type-safety с TypeScript
