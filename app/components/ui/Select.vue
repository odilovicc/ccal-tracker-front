<template>
  <div class="space-y-2">
    <label v-if="label" class="text-sm text-gray-700">{{ label }}</label>
    <select
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      :required="required"
      :class="[
        'w-full px-3 py-2 border rounded-md text-sm transition bg-white',
        error
          ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
          : 'border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900'
      ]"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    <span v-if="error" class="text-red-500 text-xs">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string | number | null
  label?: string
  placeholder?: string
  required?: boolean
  error?: string
  options: Array<{ value: string | number; label: string }>
}>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>
