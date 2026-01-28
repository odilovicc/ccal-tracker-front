<template>
  <div class="bg-white border border-gray-200 rounded-2xl p-5">
    <div class="flex items-start justify-between mb-4">
      <div :class="[
        'w-12 h-12 rounded-xl flex items-center justify-center',
        iconBgClass
      ]">
        <NuxtIcon 
          :name="`mdi:${icon}`"
        />
      </div>
      <span v-if="change" :class="[
        'text-xs font-medium px-2 py-1 rounded-full',
        change > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
      ]">
        {{ change > 0 ? '+' : '' }}{{ change }}%
      </span>
    </div>
    <p class="text-sm text-gray-500 mb-1">{{ label }}</p>
    <p class="text-2xl font-bold text-gray-900">{{ value }} <span class="text-sm text-gray-500 font-normal">{{ unit }}</span></p>
    <div v-if="showProgress" class="mt-4">
      <div class="flex items-center justify-between text-xs text-gray-500 mb-2">
        <span>Прогресс</span>
        <span>{{ progressPercentage }}%</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-1.5">
        <div
          class="bg-gray-900 h-1.5 rounded-full transition-all duration-500"
          :style="{ width: `${progressPercentage}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  icon: string;
  label: string
  value: string | number
  unit?: string
  change?: number
  progress?: number
  target?: number
  iconBgClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  iconBgClass: 'bg-gray-100'
})

const showProgress = computed(() => props.progress !== undefined && props.target !== undefined)
const progressPercentage = computed(() => {
  if (!showProgress.value) return 0
  return Math.min(((props.progress || 0) / (props.target || 1)) * 100, 100).toFixed(0)
})
</script>
