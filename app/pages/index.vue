<template>
  <div class="min-h-screen bg-gray-50">
    <div v-if="isLoading" class="sticky top-0 z-40">
      <div class="h-1 w-full bg-gray-200">
        <div
          class="h-1 bg-gray-900 transition-all duration-300"
          :style="{ width: `${loadingProgress}%` }"
        ></div>
      </div>
    </div>

    <DashboardHeader v-if="!isLoading" />

    <div v-else class="px-3 pt-3">
      <div class="flex items-center justify-between rounded-b-xl bg-white p-3 animate-pulse">
        <div class="flex w-full items-center justify-between gap-2">
          <div v-for="n in 7" :key="n" class="flex flex-col items-center gap-2">
            <div class="h-3 w-8 rounded-full bg-gray-200"></div>
            <div class="h-10 w-10 rounded-full bg-gray-200"></div>
          </div>
        </div>
      </div>
    </div>

    <main class="mx-auto max-w-7xl p-2 pb-28">
      <div v-if="isLoading" class="space-y-8 animate-pulse">
        <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div v-for="n in 4" :key="n" class="rounded-2xl border border-gray-200 bg-white p-4">
            <div class="h-4 w-16 rounded-full bg-gray-200"></div>
            <div class="mt-4 h-6 w-24 rounded-full bg-gray-200"></div>
            <div class="mt-6 h-2 w-full rounded-full bg-gray-100">
              <div class="h-2 w-2/3 rounded-full bg-gray-200"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="rounded-2xl border border-gray-200 bg-white p-6">
            <div class="mb-6 h-4 w-28 rounded-full bg-gray-200"></div>
            <div class="mx-auto h-40 w-40 rounded-full border-8 border-gray-100 bg-gray-200/40"></div>
            <div class="mt-6 grid grid-cols-3 gap-4">
              <div v-for="n in 3" :key="n" class="space-y-2 text-center">
                <div class="mx-auto h-3 w-10 rounded-full bg-gray-200"></div>
                <div class="mx-auto h-4 w-12 rounded-full bg-gray-200"></div>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-2">
            <div class="mb-6 flex items-center justify-between">
              <div class="h-4 w-40 rounded-full bg-gray-200"></div>
              <div class="h-8 w-24 rounded-lg bg-gray-200"></div>
            </div>
            <div class="flex h-44 items-end gap-3">
              <div v-for="n in 7" :key="n" class="flex-1 rounded-lg bg-gray-200" :style="{ height: `${20 + n * 10}px` }"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-2">
            <div class="mb-6 flex items-center justify-between">
              <div class="h-4 w-48 rounded-full bg-gray-200"></div>
              <div class="h-4 w-20 rounded-full bg-gray-200"></div>
            </div>
            <div class="space-y-3">
              <div v-for="n in 4" :key="n" class="flex items-center justify-between rounded-xl bg-gray-50 p-3">
                <div class="flex items-center gap-3">
                  <div class="h-10 w-10 rounded-xl bg-gray-200"></div>
                  <div class="space-y-2">
                    <div class="h-3 w-24 rounded-full bg-gray-200"></div>
                    <div class="h-3 w-16 rounded-full bg-gray-200"></div>
                  </div>
                </div>
                <div class="h-3 w-12 rounded-full bg-gray-200"></div>
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <div class="rounded-2xl border border-gray-200 bg-white p-6">
              <div class="mb-4 h-3 w-32 rounded-full bg-gray-200"></div>
              <div class="h-8 w-20 rounded-full bg-gray-200"></div>
              <div class="mt-6 h-2 w-full rounded-full bg-gray-100">
                <div class="h-2 w-2/3 rounded-full bg-gray-200"></div>
              </div>
            </div>
            <div class="rounded-2xl bg-gray-900 p-6">
              <div class="mb-3 h-3 w-24 rounded-full bg-white/30"></div>
              <div class="h-5 w-32 rounded-full bg-white/40"></div>
              <div class="mt-2 h-4 w-24 rounded-full bg-white/20"></div>
              <div class="mt-6 h-3 w-full rounded-full bg-white/20"></div>
            </div>
            <div class="rounded-2xl border border-gray-200 bg-white p-6">
              <div class="mb-4 h-3 w-16 rounded-full bg-gray-200"></div>
              <div class="flex items-center gap-2">
                <div v-for="n in 8" :key="n" class="h-2 flex-1 rounded-full bg-gray-200"></div>
              </div>
              <div class="mt-4 h-3 w-28 rounded-full bg-gray-200"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div v-for="n in 4" :key="n" class="rounded-xl border border-gray-200 bg-white p-4">
            <div class="mb-3 h-10 w-10 rounded-lg bg-gray-200"></div>
            <div class="h-4 w-32 rounded-full bg-gray-200"></div>
          </div>
        </div>
      </div>

      <div v-else class="space-y-8">
        <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardMetricCard
            icon="flame"
            label="Калории"
            :value="stats.calories.current"
            unit="ккал"
            :progress="stats.calories.current"
            :target="stats.calories.target"
            :change="5"
            iconBgClass="bg-orange-50"
          />
          <DashboardMetricCard
            icon="shoe-print"
            label="Шаги"
            :value="stats.steps.current.toLocaleString()"
            :progress="stats.steps.current"
            :target="stats.steps.target"
            :change="-2"
            iconBgClass="bg-blue-50"
          />
          <DashboardMetricCard
            icon="scale"
            label="Вес"
            :value="stats.weight"
            unit="кг"
            iconBgClass="bg-purple-50"
          />
          <DashboardMetricCard
            icon="heart"
            label="ЧСС"
            :value="stats.heartRate"
            unit="bpm"
            :change="3"
            iconBgClass="bg-red-50"
          />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="bg-white border border-gray-200 rounded-2xl p-6">
            <h2 class="text-base font-semibold text-gray-900 mb-6">Дневная норма</h2>
            <div class="max-w-[200px] mx-auto">
              <DashboardCaloriesRing
                :current="stats.calories.current"
                :total="stats.calories.target"
                color="#111827"
              />
            </div>
            <div class="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p class="text-xs text-gray-500 mb-1">Белки</p>
                <p class="text-sm font-medium text-gray-900">{{ macros.protein }}г</p>
              </div>
              <div>
                <p class="text-xs text-gray-500 mb-1">Жиры</p>
                <p class="text-sm font-medium text-gray-900">{{ macros.fats }}г</p>
              </div>
              <div>
                <p class="text-xs text-gray-500 mb-1">Углеводы</p>
                <p class="text-sm font-medium text-gray-900">{{ macros.carbs }}г</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-base font-semibold text-gray-900">Активность за неделю</h2>
              <select class="text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-gray-900">
                <option>Калории</option>
                <option>Шаги</option>
                <option>Время</option>
              </select>
            </div>
            <DashboardActivityChart :days="weeklyActivity" />
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-base font-semibold text-gray-900">Сегодняшняя активность</h2>
              <button class="text-sm text-gray-600 hover:text-gray-900">
                Показать всё
              </button>
            </div>
            <div class="space-y-3">
              <DashboardActivityItem
                icon="🍳"
                iconBg="bg-yellow-50"
                title="Завтрак"
                time="08:30"
                :calories="450"
                duration="20 мин"
              />
              <DashboardActivityItem
                icon="🏃"
                iconBg="bg-green-50"
                title="Утренняя пробежка"
                time="07:00"
                :calories="320"
                duration="30 мин"
              />
              <DashboardActivityItem
                icon="🥗"
                iconBg="bg-green-50"
                title="Обед"
                time="13:00"
                :calories="680"
                duration="30 мин"
              />
              <DashboardActivityItem
                icon="💪"
                iconBg="bg-blue-50"
                title="Силовая тренировка"
                time="18:00"
                :calories="420"
                duration="45 мин"
              />
            </div>
          </div>

          <div class="space-y-4">
            <div class="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 class="text-sm font-medium text-gray-500 mb-3">Индекс массы тела</h3>
              <div class="flex items-end gap-3">
                <p class="text-4xl font-bold text-gray-900">{{ bmi.value }}</p>
                <p class="text-sm text-gray-500 mb-2">{{ bmi.category }}</p>
              </div>
              <div class="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  class="h-full bg-gray-900 rounded-full transition-all"
                  :style="{ width: `${bmi.percentage}%` }"
                ></div>
              </div>
            </div>

            <div class="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-6">
              <h3 class="text-sm font-medium opacity-90 mb-3">Ваша цель</h3>
              <p class="text-xl font-semibold mb-1">Сброс жира</p>
              <p class="text-sm opacity-75">-500 ккал в день</p>
              <div class="mt-4 pt-4 border-t border-white/20">
                <div class="flex items-center justify-between text-sm">
                  <span class="opacity-75">Прогресс</span>
                  <span class="font-medium">68%</span>
                </div>
              </div>
            </div>

            <div class="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 class="text-sm font-medium text-gray-500 mb-4">Вода</h3>
              <div class="flex items-center gap-2 mb-3">
                <div v-for="n in 8" :key="n" class="flex-1">
                  <div :class="[
                    'h-2 rounded-full transition-colors',
                    n <= waterGlasses ? 'bg-blue-500' : 'bg-gray-200'
                  ]"></div>
                </div>
              </div>
              <p class="text-sm text-gray-600">{{ waterGlasses }} из 8 стаканов</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button class="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors text-left">
            <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <span class="text-xl">🍽️</span>
            </div>
            <p class="text-sm font-medium text-gray-900">Добавить прием пищи</p>
          </button>
          <button class="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors text-left">
            <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <span class="text-xl">🏋️</span>
            </div>
            <p class="text-sm font-medium text-gray-900">Новая тренировка</p>
          </button>
          <button class="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors text-left">
            <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <span class="text-xl">⚖️</span>
            </div>
            <p class="text-sm font-medium text-gray-900">Обновить вес</p>
          </button>
          <button class="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors text-left">
            <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <span class="text-xl">📊</span>
            </div>
            <p class="text-sm font-medium text-gray-900">Статистика</p>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const DashboardHeader = defineAsyncComponent(() => import("~/components/dashboard/Header.vue"))
const { getMe } = useAuthStore()

const isLoading = ref(true)
const loadingProgress = ref(12)
let progressTimer: ReturnType<typeof setInterval> | null = null

const stats = {
  calories: {
    current: 1847,
    target: 2000
  },
  steps: {
    current: 8245,
    target: 10000
  },
  weight: 72.5,
  heartRate: 68
}

const macros = {
  protein: 120,
  fats: 55,
  carbs: 180
}

const weeklyActivity = [
  { label: 'Пн', value: 1800, isToday: false },
  { label: 'Вт', value: 2100, isToday: false },
  { label: 'Ср', value: 1950, isToday: false },
  { label: 'Чт', value: 2200, isToday: false },
  { label: 'Пт', value: 1700, isToday: false },
  { label: 'Сб', value: 2400, isToday: false },
  { label: 'Вс', value: 1847, isToday: true }
]

const bmi = {
  value: '22.4',
  category: 'Нормальный',
  percentage: 60
}

const waterGlasses = 5

const startLoadingProgress = () => {
  progressTimer = setInterval(() => {
    if (loadingProgress.value < 90) {
      loadingProgress.value = Math.min(90, loadingProgress.value + Math.floor(Math.random() * 8 + 4))
    }
  }, 350)
}

const finishLoading = () => {
  loadingProgress.value = 100
  if (progressTimer) {
    clearInterval(progressTimer)
  }
  window.setTimeout(() => {
    isLoading.value = false
  }, 200)
}

onMounted(async () => {
  startLoadingProgress()
  const startedAt = Date.now()

  try {
    await getMe()
  } catch {
    // Ignore auth fetch errors for dashboard skeleton.
  }

  const elapsed = Date.now() - startedAt
  const remaining = Math.max(0, 650 - elapsed)
  window.setTimeout(() => {
    finishLoading()
  }, remaining)
})

onBeforeUnmount(() => {
  if (progressTimer) {
    clearInterval(progressTimer)
  }
})
</script>
