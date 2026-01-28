<template>
  <div class="relative w-full aspect-square">
    <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
      <!-- Background circle -->
      <circle
        cx="50"
        cy="50"
        :r="radius"
        fill="none"
        stroke="#f3f4f6"
        :stroke-width="strokeWidth"
      />
      <!-- Progress circle -->
      <circle
        cx="50"
        cy="50"
        :r="radius"
        fill="none"
        :stroke="color"
        :stroke-width="strokeWidth"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        stroke-linecap="round"
        class="transition-all duration-500"
      />
    </svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <p class="text-3xl font-bold text-gray-900">{{ current }}</p>
      <p class="text-xs text-gray-500 mt-1">из {{ total }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  current: number
  total: number
  color?: string
  strokeWidth?: number
}

const props = withDefaults(defineProps<Props>(), {
  color: '#111827',
  strokeWidth: 8
})

const radius = computed(() => 50 - props.strokeWidth / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const percentage = computed(() => Math.min((props.current / props.total) * 100, 100))
const dashOffset = computed(() => {
  return circumference.value - (percentage.value / 100) * circumference.value
})
</script>
