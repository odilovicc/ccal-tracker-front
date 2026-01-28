<template>
  <div class="min-h-screen bg-white flex items-center justify-center p-6">
    <div class="w-full max-w-sm">
      <div class="space-y-8">
        <!-- Header -->
        <div class="space-y-2">
          <h1 class="text-2xl font-medium text-gray-900">Вход</h1>
          <p class="text-sm text-gray-500">Введите данные для входа в систему</p>
        </div>

        <!-- Form -->
        <AppForm
          ref="formRef"
          :config="formConfig"
          v-model="formData"
          :is-submitting="isSubmitting"
          @submit="handleSubmit"
        />

        <!-- Register Link -->
        <div class="text-center">
          <p class="text-sm text-gray-600">
            Нет аккаунта?
            <NuxtLink to="/auth/register" class="text-gray-900 font-medium hover:underline">
              Зарегистрироваться
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormConfig } from '~/types/form'

const { authorize } = useAuthStore()
const { success, error: showError } = useCustomToast()

const formRef = ref()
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
        { type: 'email', message: 'Неверный формат email' }
      ]
    },
    {
      name: 'password',
      type: 'password',
      label: 'Пароль',
      placeholder: '••••••••',
      validation: [
        { type: 'required', message: 'Пароль обязателен' }
      ]
    }
  ],
  submitLabel: 'Войти',
  spacing: 'normal'
}

const extractError = (err: any) => {
  const data = err?.response?._data || err?.response?.data || {}
  const bag = (data && typeof data === 'object') ? (data.errors || data) : {}

  const field = Object.keys(bag).find(
    (key) => Array.isArray(bag[key]) || typeof bag[key] === 'string'
  ) || null

  const rawMessages = field ? bag[field] : data.message || bag?.message
  const message = Array.isArray(rawMessages)
    ? rawMessages.join(' ')
    : rawMessages || 'Произошла ошибка'

  return { field, message }
}

function handleSubmit(data: Record<string, any>) {
  isSubmitting.value = true

  authorize(data)
    .then(() => {
      success('Вы успешно авторизованы!')
      setTimeout(() => {
        navigateTo('/')
      }, 1000)
    })
    .catch((err) => {
      const { field, message } = extractError(err)

      if (field && formRef.value) {
        formRef.value.setErrors({ [field]: message })
      }

      showError(message || 'Ошибка авторизации. Проверьте правильность данных.')
    })
    .finally(() => {
      isSubmitting.value = false
    })
}

definePageMeta({
  layout: 'auth'
})
</script>
