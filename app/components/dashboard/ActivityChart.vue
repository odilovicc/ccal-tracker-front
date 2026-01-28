<template>
  <div class="space-y-4">
    <div class="flex items-end justify-between h-32 gap-2">
      <div
        v-for="(day, index) in days"
        :key="index"
        class="flex-1 flex flex-col items-center gap-2"
      >
        <div class="w-full bg-gray-100 rounded-full relative overflow-hidden">
          <div
            :class="[
              'rounded-full transition-all duration-500',
              day.isToday ? 'bg-gray-900' : 'bg-gray-300'
            ]"
            :style="{
              height: `${(day.value / maxValue) * 100}px`
            }"
          ></div>
        </div>
        <span :class="[
          'text-xs',
          day.isToday ? 'text-gray-900 font-medium' : 'text-gray-500'
        ]">
          {{ day.label }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface DayData {
  label: string
  value: number
  isToday?: boolean
}

interface Props {
  days: DayData[]
}

const props = defineProps<Props>()

const maxValue = computed(() => {
  return Math.max(...props.days.map(d => d.value), 1)
})
</script>
