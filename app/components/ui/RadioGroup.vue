<template>
  <div class="space-y-3">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      @click="$emit('update:modelValue', option.value)"
      :class="[
        'w-full p-3 rounded-md border transition-all text-left',
        modelValue === option.value
          ? 'border-gray-900 bg-gray-50'
          : 'border-gray-300 hover:border-gray-400'
      ]"
    >
      <div class="flex items-center gap-3">
        <div :class="[
          'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0',
          modelValue === option.value
            ? 'border-gray-900 bg-gray-900'
            : 'border-gray-300'
        ]">
          <div v-if="modelValue === option.value" class="w-2 h-2 bg-white rounded-full"></div>
        </div>
        <div class="flex-1">
          <div class="flex items-center justify-between">
            <p class="text-sm font-medium text-gray-900">{{ option.label }}</p>
            <span v-if="option.badge" class="text-xs text-gray-500">{{ option.badge }}</span>
          </div>
          <p class="text-xs text-gray-500 mt-0.5">{{ option.description }}</p>
        </div>
      </div>
    </button>
  </div>
</template>

<script setup lang="ts">
export interface RadioOption {
  value: string | number
  label: string
  description?: string
  badge?: string
}

defineProps<{
  modelValue: string | number | null
  options: RadioOption[]
}>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>
