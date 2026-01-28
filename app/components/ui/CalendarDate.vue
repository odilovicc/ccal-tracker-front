<template>
    <button type="button" class="flex flex-col items-center gap-y-2 p-1" :class="!props.isActiveDay ? ' opacity-30' : ''">
        <span>{{ props.weekDayName }}</span>
        <span class="p-3 py-1.5 bg-primary text-secondary w-max rounded-xl text-xs">{{props.date}}</span>
    </button>
</template>
<script setup lang="ts">

const props = defineProps<{
    weekDayName: string,
    date: number;
    isActiveDay?: boolean;
}>()
</script>