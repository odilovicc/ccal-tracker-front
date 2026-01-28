<template>
  <div class="p-4 border border-gray-200 rounded-md">
    <p class="text-xs text-gray-500">{{ label }}</p>
    <p class="text-2xl font-medium text-gray-900 mt-1">{{ value }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
}>()
</script>
