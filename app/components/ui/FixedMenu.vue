<template>
  <div class="fixed inset-x-0 bottom-0 z-50 pb-[env(safe-area-inset-bottom)]">
    <div class="mx-auto max-w-md px-3 pb-3">
      <div class="relative">
        <div
          class="h-16 rounded-2xl border border-gray-200 bg-white/95 shadow-[0_18px_40px_-26px_rgba(17,24,39,0.45)] backdrop-blur"
        >
          <div class="grid h-full grid-cols-5 items-center">
            <NuxtLink
              v-for="item in navItems"
              :key="item.key"
              :to="{ path: item.to }"
              :aria-label="item.label"
              class="group flex h-full items-center justify-center"
            >
              <div
                :class="[
                  'flex flex-col items-center gap-1 text-[10px] font-medium transition-all',
                  item.isPrimary ? 'text-white' : isActive(item) ? 'text-gray-900' : 'text-gray-500'
                ]"
              >
                <div
                  :class="[
                    'flex items-center justify-center rounded-xl border transition-all',
                    item.isPrimary
                      ? 'h-14 w-14 -translate-y-6 rounded-full border-white bg-gray-900 shadow-[0_12px_26px_-12px_rgba(17,24,39,0.65)]'
                      : isActive(item)
                        ? 'h-10 w-10 border-gray-900 bg-gray-900 text-white'
                        : 'h-10 w-10 border-gray-200 bg-gray-100 group-hover:border-gray-300 group-hover:bg-white'
                  ]"
                >
                  <NuxtIcon :name="useIcon(item.icon)" class="text-lg" />
                </div>
                <!-- <span v-if="!item.isPrimary">{{ item.label }}</span> -->
              </div>
            </NuxtLink>
          </div>
        </div>
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-4 rounded-b-2xl bg-gradient-to-t from-white"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const navItems = [
  { key: 'home', label: 'Главная', icon: 'home', to: '/', isPrimary: false },
  { key: 'water', label: 'Вода', icon: 'cup-water', to: '/water', isPrimary: false },
  { key: 'scan', label: 'Скан', icon: 'camera', to: '/scan', isPrimary: true },
  { key: 'stats', label: 'Статы', icon: 'poll', to: '/stats', isPrimary: false },
  { key: 'settings', label: 'Профиль', icon: 'cog', to: '/settings', isPrimary: false }
]

const isActive = (item: { to: string }) => {
  if (item.to === '/') {
    return route.path === '/'
  }

  return route.path.startsWith(item.to)
}
</script>
