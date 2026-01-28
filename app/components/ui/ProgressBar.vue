<template>
  <div class="space-y-3">
    <div class="flex justify-between items-center">
      <span class="text-xs text-gray-500">{{ label }}</span>
      <span class="text-xs text-gray-500">{{ percentage }}%</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-1">
      <div
        class="bg-gray-900 h-1 rounded-full transition-all duration-300"
        :style="{ width: `${percentage}%` }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label?: string
  percentage: number
}>()
</script>
