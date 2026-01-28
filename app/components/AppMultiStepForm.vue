<template>
  <div class="space-y-8">
    <!-- Progress Bar -->
    <UiProgressBar
      v-if="showProgress"
      :label="`Шаг ${currentStep + 1} из ${totalSteps}`"
      :percentage="Math.round(((currentStep + 1) / totalSteps) * 100)"
    />

    <!-- Step Header -->
    <div class="space-y-2">
      <h1 class="text-2xl font-medium text-gray-900">{{ currentStepConfig.title }}</h1>
      <p v-if="currentStepConfig.description" class="text-sm text-gray-500">
        {{ currentStepConfig.description }}
      </p>
    </div>

    <!-- Step Form -->
    <form @submit.prevent="handleNext" class="space-y-5">
      <!-- Render current step fields -->
      <template v-for="field in currentStepConfig.fields" :key="field.name">
        <!-- Text/Email/Password/Tel/URL/Number -->
        <UiInput
          v-if="['text', 'email', 'password', 'tel', 'url', 'number'].includes(field.type)"
          v-model="formData[field.name]"
          :label="field.label"
          :type="field.type"
          :placeholder="field.placeholder"
          :error="errors[field.name]"
          :required="hasRequiredRule(field)"
          :min="field.min"
          :max="field.max"
          :step="field.step"
          @blur="validateSingleField(field)"
        />

        <!-- Select -->
        <UiSelect
          v-else-if="field.type === 'select'"
          v-model="formData[field.name]"
          :label="field.label"
          :placeholder="field.placeholder"
          :options="field.options as SelectOption[]"
          :error="errors[field.name]"
          :required="hasRequiredRule(field)"
          @blur="validateSingleField(field)"
        />

        <!-- Radio Group -->
        <div v-else-if="field.type === 'radio'" class="space-y-2">
          <label v-if="field.label" class="text-sm text-gray-700">{{ field.label }}</label>
          <UiRadioGroup
            v-model="formData[field.name]"
            :options="field.options as RadioOption[]"
            @update:model-value="validateSingleField(field)"
          />
          <span v-if="errors[field.name]" class="text-red-500 text-xs">{{ errors[field.name] }}</span>
        </div>
      </template>

      <!-- Custom slot for additional content in step -->
      <slot :name="`step-${currentStep}`" :formData="formData" />

      <!-- Navigation Buttons -->
      <div class="flex gap-3 pt-3">
        <UiButton
          v-if="allowBackNavigation && currentStep > 0"
          type="button"
          variant="secondary"
          full-width
          @click="handleBack"
        >
          Назад
        </UiButton>
        <UiButton
          type="submit"
          variant="primary"
          full-width
          :disabled="isSubmitting"
        >
          {{ isLastStep ? (isSubmitting ? 'Загрузка...' : 'Завершить') : 'Далее' }}
        </UiButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import type { MultiStepFormConfig } from '~/types/multi-step-form'
import type { FormField, FormErrors, SelectOption, RadioOption } from '~/types/form'
import { useFormValidation } from '~/composables/useFormValidation'

interface Props {
  config: MultiStepFormConfig
  modelValue?: Record<string, any>
  isSubmitting?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isSubmitting: false
})

const emit = defineEmits<{
  submit: [data: Record<string, any>]
  'step-change': [step: number]
  'update:modelValue': [data: Record<string, any>]
}>()

const { validateField, validateForm } = useFormValidation()

const currentStep = ref(0)
const formData = reactive<Record<string, any>>({})
const errors = reactive<FormErrors>({})

// Initialize form data
const initializeFormData = () => {
  props.config.steps.forEach(step => {
    step.fields.forEach(field => {
      if (props.modelValue && props.modelValue[field.name] !== undefined) {
        formData[field.name] = props.modelValue[field.name]
      } else if (field.defaultValue !== undefined) {
        formData[field.name] = field.defaultValue
      } else {
        switch (field.type) {
          case 'checkbox':
            formData[field.name] = false
            break
          case 'range':
            formData[field.name] = field.min || 0
            break
          default:
            formData[field.name] = ''
        }
      }
    })
  })
}

initializeFormData()

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    Object.keys(newValue).forEach(key => {
      formData[key] = newValue[key]
    })
  }
}, { deep: true })

// Emit changes to parent
watch(formData, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })

// Computed
const totalSteps = computed(() => props.config.steps.length)
const showProgress = computed(() => props.config.showProgress !== false)
const allowBackNavigation = computed(() => props.config.allowBackNavigation !== false)
const isLastStep = computed(() => currentStep.value === totalSteps.value - 1)
const currentStepConfig = computed(() => props.config.steps[currentStep.value])

// Helper functions
const hasRequiredRule = (field: FormField): boolean => {
  return field.validation?.some(rule => rule.type === 'required') || false
}

const validateSingleField = (field: FormField) => {
  const error = validateField(formData[field.name], field.validation, formData)
  if (error) {
    errors[field.name] = error
  } else {
    delete errors[field.name]
  }
}

const validateCurrentStep = (): boolean => {
  // Clear current step errors
  currentStepConfig.value.fields.forEach(field => {
    delete errors[field.name]
  })

  // Validate current step fields
  const result = validateForm(formData, currentStepConfig.value.fields)

  if (!result.isValid) {
    Object.assign(errors, result.errors)
    return false
  }

  return true
}

const handleNext = () => {
  if (!validateCurrentStep()) {
    return
  }

  if (isLastStep.value) {
    emit('submit', { ...formData })
  } else {
    currentStep.value++
    emit('step-change', currentStep.value)
  }
}

const handleBack = () => {
  if (currentStep.value > 0) {
    currentStep.value--
    emit('step-change', currentStep.value)
  }
}

// Expose methods
defineExpose({
  reset: () => {
    currentStep.value = 0
    initializeFormData()
    Object.keys(errors).forEach(key => delete errors[key])
  },
  setErrors: (newErrors: FormErrors) => {
    Object.assign(errors, newErrors)
  },
  goToStep: (step: number) => {
    if (step >= 0 && step < totalSteps.value) {
      currentStep.value = step
    }
  }
})
</script>
