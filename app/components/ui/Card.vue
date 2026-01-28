<template>
  <div :class="['border border-gray-200 rounded-md', paddingClass]">
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  padding?: 'none' | 'sm' | 'md' | 'lg'
}>(), {
  padding: 'md'
})

const paddingClass = computed(() => {
  const classes = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  }
  return classes[props.padding]
})
</script>
