<template>
  <div class="min-h-screen bg-white flex items-center justify-center p-6">
    <div class="w-full max-w-sm">
      <AppMultiStepForm
        ref="formRef"
        :config="formConfig"
        v-model="formData"
        :is-submitting="isSubmitting"
        @submit="handleSubmit"
      >
        <!-- Step 2: BMI Display -->
        <template #step-1="{ formData: data }">
          <div v-if="calculatedBMI(data)" class="p-3 bg-gray-50 rounded-md border border-gray-200">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-900">BMI: {{ calculatedBMI(data) }}</p>
                <p class="text-xs text-gray-500 mt-0.5">{{ bmiCategory(calculatedBMI(data)!) }}</p>
              </div>
            </div>
          </div>
        </template>

        <!-- Step 4: Calorie Preview -->
        <template #step-3="{ formData: data }">
          <div v-if="estimatedCalories(data)" class="p-3 bg-gray-50 rounded-md border border-gray-200">
            <p class="text-xs text-gray-500">Рекомендуемое потребление</p>
            <p class="text-2xl font-medium text-gray-900 mt-1">
              {{ estimatedCalories(data) }} <span class="text-sm text-gray-500">ккал/день</span>
            </p>
          </div>
        </template>
      </AppMultiStepForm>

      <!-- Login Link -->
      <div class="text-center mt-8">
        <p class="text-sm text-gray-600">
          Уже есть аккаунт?
          <NuxtLink to="/auth/login" class="text-gray-900 font-medium hover:underline">
            Войти
          </NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { MultiStepFormConfig } from '~/types/multi-step-form'

const { register } = useAuthStore()
const { success, error: showError } = useCustomToast()

const formRef = ref()
const isSubmitting = ref(false)

const formData = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  gender: '',
  weight: '',
  height: '',
  goal: '',
  activityLevel: ''
})

const formConfig: MultiStepFormConfig = {
  showProgress: true,
  allowBackNavigation: true,
  steps: [
    // Step 1: Basic Info
    {
      title: 'Создайте аккаунт',
      description: 'Введите базовые данные для регистрации',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Имя',
          placeholder: 'Ваше имя',
          validation: [
            { type: 'required', message: 'Имя обязательно' }
          ]
        },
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
            { type: 'required', message: 'Пароль обязателен' },
            { type: 'minLength', value: 6, message: 'Минимум 6 символов' }
          ]
        },
        {
          name: 'confirmPassword',
          type: 'password',
          label: 'Подтвердите пароль',
          placeholder: '••••••••',
          validation: [
            { type: 'required', message: 'Подтверждение пароля обязательно' },
            {
              type: 'custom',
              message: 'Пароли не совпадают',
              validator: (value, data) => {
                return value === data?.password
              }
            }
          ]
        }
      ]
    },
    // Step 2: Physical Parameters
    {
      title: 'Расскажите о себе',
      description: 'Физические параметры для точного расчета',
      fields: [
        {
          name: 'age',
          type: 'number',
          label: 'Возраст',
          placeholder: '25',
          min: 13,
          max: 100,
          validation: [
            { type: 'required', message: 'Возраст обязателен' },
            { type: 'min', value: 13, message: 'Минимальный возраст 13 лет' },
            { type: 'max', value: 100, message: 'Максимальный возраст 100 лет' }
          ]
        },
        {
          name: 'gender',
          type: 'select',
          label: 'Пол',
          placeholder: 'Выбрать',
          options: [
            { value: 'male', label: 'Мужской' },
            { value: 'female', label: 'Женский' }
          ],
          validation: [
            { type: 'required', message: 'Пол обязателен' }
          ]
        },
        {
          name: 'weight',
          type: 'number',
          label: 'Вес (кг)',
          placeholder: '70',
          min: 30,
          max: 300,
          step: 0.1,
          validation: [
            { type: 'required', message: 'Вес обязателен' },
            { type: 'min', value: 30, message: 'Минимальный вес 30 кг' },
            { type: 'max', value: 300, message: 'Максимальный вес 300 кг' }
          ]
        },
        {
          name: 'height',
          type: 'number',
          label: 'Рост (см)',
          placeholder: '175',
          min: 120,
          max: 250,
          validation: [
            { type: 'required', message: 'Рост обязателен' },
            { type: 'min', value: 120, message: 'Минимальный рост 120 см' },
            { type: 'max', value: 250, message: 'Максимальный рост 250 см' }
          ]
        }
      ]
    },
    // Step 3: Goal Selection
    {
      title: 'Определите цель',
      description: 'Что вы хотите достичь?',
      fields: [
        {
          name: 'goal',
          type: 'radio',
          options: [
            {
              value: 'fat_loss',
              label: 'Сброс жира',
              description: 'Снижение веса и процента жира'
            },
            {
              value: 'muscle_gain',
              label: 'Набор мышечной массы',
              description: 'Увеличение мышечной массы и силы'
            },
            {
              value: 'maintenance',
              label: 'Поддержание формы',
              description: 'Сохранение текущего веса'
            },
            {
              value: 'recomposition',
              label: 'Рекомпозиция тела',
              description: 'Набрать мышцы и сжечь жир'
            }
          ],
          validation: [
            { type: 'required', message: 'Выберите цель' }
          ]
        }
      ]
    },
    // Step 4: Activity Level
    {
      title: 'Уровень активности',
      description: 'Как часто вы занимаетесь спортом?',
      fields: [
        {
          name: 'activityLevel',
          type: 'radio',
          options: [
            {
              value: 'sedentary',
              label: 'Минимальная активность',
              badge: '1.2x',
              description: 'Сидячая работа, почти нет физических нагрузок'
            },
            {
              value: 'light',
              label: 'Легкая активность',
              badge: '1.375x',
              description: 'Легкие тренировки 1-3 раза в неделю'
            },
            {
              value: 'moderate',
              label: 'Умеренная активность',
              badge: '1.55x',
              description: 'Тренировки средней интенсивности 3-5 раз в неделю'
            },
            {
              value: 'active',
              label: 'Высокая активность',
              badge: '1.725x',
              description: 'Интенсивные тренировки 6-7 раз в неделю'
            },
            {
              value: 'very_active',
              label: 'Очень высокая активность',
              badge: '1.9x',
              description: 'Ежедневные интенсивные тренировки + физическая работа'
            }
          ],
          validation: [
            { type: 'required', message: 'Выберите уровень активности' }
          ]
        }
      ]
    }
  ]
}

// Calculations
const calculatedBMI = (data: any) => {
  const weight = Number(data.weight)
  const height = Number(data.height)

  if (weight && height) {
    const heightInMeters = height / 100
    const bmi = weight / (heightInMeters * heightInMeters)
    return bmi.toFixed(1)
  }
  return null
}

const bmiCategory = (bmi: string) => {
  const bmiValue = parseFloat(bmi)
  if (bmiValue < 18.5) return 'Недостаточный вес'
  if (bmiValue < 25) return 'Нормальный вес'
  if (bmiValue < 30) return 'Избыточный вес'
  return 'Ожирение'
}

const estimatedCalories = (data: any) => {
  const weight = Number(data.weight)
  const height = Number(data.height)
  const age = Number(data.age)

  if (!weight || !height || !age || !data.gender || !data.activityLevel || !data.goal) {
    return null
  }

  // Mifflin-St Jeor Equation
  let bmr: number
  if (data.gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161
  }

  // Activity multiplier
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  }

  let tdee = bmr * multipliers[data.activityLevel]

  // Goal adjustment
  if (data.goal === 'fat_loss') {
    tdee -= 500
  } else if (data.goal === 'muscle_gain') {
    tdee += 300
  }

  return Math.round(tdee)
}

const handleSubmit = (data: Record<string, any>) => {
  isSubmitting.value = true

  // Remove confirmPassword and convert numbers before sending
  const { confirmPassword, ...rest } = data

  const registrationData = {
    ...rest,
    age: Number(rest.age),
    weight: Number(rest.weight),
    height: Number(rest.height)
  }

  register(registrationData as any)
    .then(() => {
      success('Регистрация прошла успешно! Добро пожаловать!')
      setTimeout(() => {
        navigateTo('/')
      }, 1000)
    })
    .catch((err) => {
      showError(err?.response?._data?.message || 'Ошибка регистрации. Попробуйте еще раз.')
    })
    .finally(() => {
      isSubmitting.value = false
    })
}

definePageMeta({
  layout: 'auth'
})
</script>
