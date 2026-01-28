<template>
  <form @submit.prevent="handleSubmit" :class="['space-y-' + spacingMap[spacing]]">
    <!-- Render Fields -->
    <template v-for="field in visibleFields" :key="field.name">
      <!-- Text/Email/Password/Tel/URL -->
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

      <!-- Textarea -->
      <div v-else-if="field.type === 'textarea'" class="space-y-2">
        <label v-if="field.label" class="text-sm text-gray-700">{{ field.label }}</label>
        <textarea
          v-model="formData[field.name]"
          :placeholder="field.placeholder"
          :class="[
            'w-full px-3 py-2 border rounded-md text-sm transition resize-none',
            errors[field.name]
              ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
              : 'border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900'
          ]"
          rows="4"
          @blur="validateSingleField(field)"
        ></textarea>
        <span v-if="errors[field.name]" class="text-red-500 text-xs">{{ errors[field.name] }}</span>
      </div>

      <!-- Range -->
      <div v-else-if="field.type === 'range'" class="space-y-2">
        <div class="flex items-center justify-between">
          <label v-if="field.label" class="text-sm text-gray-700">{{ field.label }}</label>
          <span class="text-sm text-gray-900">{{ formData[field.name] }}</span>
        </div>
        <input
          v-model="formData[field.name]"
          type="range"
          :min="field.min"
          :max="field.max"
          :step="field.step || 1"
          class="w-full"
          @input="validateSingleField(field)"
        />
        <span v-if="errors[field.name]" class="text-red-500 text-xs">{{ errors[field.name] }}</span>
      </div>

      <!-- Checkbox -->
      <div v-else-if="field.type === 'checkbox'" class="flex items-center gap-2">
        <input
          v-model="formData[field.name]"
          type="checkbox"
          :id="field.name"
          class="w-4 h-4 border-gray-300 rounded focus:ring-gray-900"
          @change="validateSingleField(field)"
        />
        <label v-if="field.label" :for="field.name" class="text-sm text-gray-700">{{ field.label }}</label>
        <span v-if="errors[field.name]" class="text-red-500 text-xs ml-2">{{ errors[field.name] }}</span>
      </div>

      <!-- Date -->
      <UiInput
        v-else-if="field.type === 'date'"
        v-model="formData[field.name]"
        :label="field.label"
        type="date"
        :error="errors[field.name]"
        :required="hasRequiredRule(field)"
        @blur="validateSingleField(field)"
      />
    </template>

    <!-- Buttons -->
    <div :class="['flex gap-3', showCancelButton ? 'pt-3' : 'pt-3']">
      <UiButton
        v-if="showCancelButton"
        type="button"
        variant="secondary"
        :full-width="!showCancelButton"
        @click="$emit('cancel')"
      >
        {{ cancelLabel }}
      </UiButton>
      <UiButton
        type="submit"
        variant="primary"
        :full-width="true"
        :disabled="isSubmitting"
      >
        {{ isSubmitting ? 'Загрузка...' : submitLabel }}
      </UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import type { FormConfig, FormField, FormErrors, SelectOption, RadioOption } from '~/types/form'
import { useFormValidation } from '~/composables/useFormValidation'

interface Props {
  config: FormConfig
  modelValue?: Record<string, any>
  isSubmitting?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isSubmitting: false
})

const emit = defineEmits<{
  submit: [data: Record<string, any>]
  cancel: []
  'update:modelValue': [data: Record<string, any>]
}>()

const { validateField, validateForm } = useFormValidation()

// Form data
const formData = reactive<Record<string, any>>({})

// Initialize form data with default values
const initializeFormData = () => {
  props.config.fields.forEach(field => {
    if (props.modelValue && props.modelValue[field.name] !== undefined) {
      formData[field.name] = props.modelValue[field.name]
    } else if (field.defaultValue !== undefined) {
      formData[field.name] = field.defaultValue
    } else {
      // Set appropriate default based on type
      switch (field.type) {
        case 'checkbox':
          formData[field.name] = false
          break
        case 'number':
        case 'range':
          formData[field.name] = field.min || 0
          break
        default:
          formData[field.name] = ''
      }
    }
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

// Emit changes
watch(formData, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })

// Errors
const errors = reactive<FormErrors>({})

// Computed properties
const submitLabel = computed(() => props.config.submitLabel || 'Отправить')
const cancelLabel = computed(() => props.config.cancelLabel || 'Отмена')
const showCancelButton = computed(() => props.config.showCancelButton || false)
const spacing = computed(() => props.config.spacing || 'normal')

const spacingMap = {
  compact: '3',
  normal: '4',
  relaxed: '5'
}

// Filter visible fields
const visibleFields = computed(() => {
  return props.config.fields.filter(field => {
    if (!field.visible) return true
    return field.visible(formData)
  })
})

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

const handleSubmit = () => {
  // Clear previous errors
  Object.keys(errors).forEach(key => delete errors[key])

  // Validate all fields
  const result = validateForm(formData, visibleFields.value)

  if (!result.isValid) {
    Object.assign(errors, result.errors)
    return
  }

  // Emit submit with form data
  emit('submit', { ...formData })
}

// Expose methods for parent component
defineExpose({
  validate: () => {
    const result = validateForm(formData, visibleFields.value)
    Object.assign(errors, result.errors)
    return result.isValid
  },
  reset: () => {
    initializeFormData()
    Object.keys(errors).forEach(key => delete errors[key])
  },
  setErrors: (newErrors: FormErrors) => {
    Object.assign(errors, newErrors)
  }
})
</script>
