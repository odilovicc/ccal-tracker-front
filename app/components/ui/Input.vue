<template>
  <div class="space-y-2">
    <label v-if="label" class="text-sm text-gray-700">{{ label }}</label>
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :min="min"
      :max="max"
      :step="step"
      :class="[
        'w-full px-3 py-2 border rounded-md text-sm transition',
        error
          ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
          : 'border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900'
      ]"
    />
    <span v-if="error" class="text-red-500 text-xs">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string | number | null
  label?: string
  type?: string
  placeholder?: string
  required?: boolean
  error?: string
  min?: number | string
  max?: number | string
  step?: number | string
}>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>
