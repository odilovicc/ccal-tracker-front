<template>
  <div class="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
    <div :class="['w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0', iconBg]">
      <span class="text-xl">{{ icon }}</span>
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-sm font-medium text-gray-900 truncate">{{ title }}</p>
      <p class="text-xs text-gray-500">{{ time }}</p>
    </div>
    <div class="text-right flex-shrink-0">
      <p class="text-sm font-medium text-gray-900">{{ calories }} ккал</p>
      <p class="text-xs text-gray-500">{{ duration }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  icon: string
  iconBg?: string
  title: string
  time: string
  calories: number
  duration: string
}

withDefaults(defineProps<Props>(), {
  iconBg: 'bg-gray-100'
})
</script>
