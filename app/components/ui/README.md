# UI Components Documentation

Минималистичные переиспользуемые UI компоненты для проекта Fitness App.

## Компоненты

### Input
Универсальное поле ввода с поддержкой валидации и различных типов.

**Props:**
- `modelValue` (string | number | null) - значение поля
- `label` (string, optional) - заголовок поля
- `type` (string, optional) - тип input (text, email, password, number и т.д.)
- `placeholder` (string, optional) - placeholder текст
- `required` (boolean, optional) - обязательное поле
- `error` (string, optional) - текст ошибки
- `min` (number | string, optional) - минимальное значение
- `max` (number | string, optional) - максимальное значение
- `step` (number | string, optional) - шаг для number type

**Использование:**
```vue
<UiInput
  v-model="form.email"
  label="Email"
  type="email"
  placeholder="your@email.com"
  :error="errors.email"
  required
/>
```

---

### Select
Выпадающий список с поддержкой валидации.

**Props:**
- `modelValue` (string | number | null) - выбранное значение
- `label` (string, optional) - заголовок
- `placeholder` (string, optional) - placeholder для пустого значения
- `required` (boolean, optional) - обязательное поле
- `error` (string, optional) - текст ошибки
- `options` (Array<{ value: string | number; label: string }>) - опции для выбора

**Использование:**
```vue
<UiSelect
  v-model="formData.gender"
  label="Пол"
  placeholder="Выбрать"
  :options="[
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' }
  ]"
  required
/>
```

---

### RadioGroup
Группа radio buttons в минималистичном стиле.

**Props:**
- `modelValue` (string | number | null) - выбранное значение
- `options` (Array<RadioOption>) - опции для выбора
  - `value` (string | number) - значение опции
  - `label` (string) - заголовок опции
  - `description` (string, optional) - описание опции
  - `badge` (string, optional) - бейдж справа (например, "1.5x")

**Использование:**
```vue
<UiRadioGroup
  v-model="formData.goal"
  :options="[
    {
      value: 'fat_loss',
      label: 'Сброс жира',
      description: 'Снижение веса и процента жира'
    },
    {
      value: 'muscle_gain',
      label: 'Набор мышечной массы',
      description: 'Увеличение мышечной массы и силы'
    }
  ]"
/>
```

---

### Button
Универсальная кнопка с различными вариантами стилей.

**Props:**
- `type` ('button' | 'submit' | 'reset', optional) - тип кнопки
- `variant` ('primary' | 'secondary' | 'ghost', optional) - вариант стиля
- `disabled` (boolean, optional) - заблокировать кнопку
- `fullWidth` (boolean, optional) - растянуть на всю ширину

**Варианты:**
- `primary` - черная кнопка с белым текстом
- `secondary` - белая кнопка с серой рамкой
- `ghost` - прозрачная кнопка

**Использование:**
```vue
<UiButton type="submit" variant="primary" full-width>
  Войти
</UiButton>

<UiButton variant="secondary" @click="handleCancel">
  Отмена
</UiButton>
```

---

### ProgressBar
Минималистичный прогресс-бар с процентами.

**Props:**
- `label` (string, optional) - текст слева
- `percentage` (number) - процент выполнения (0-100)

**Использование:**
```vue
<UiProgressBar
  :label="`Шаг ${currentStep} из ${totalSteps}`"
  :percentage="Math.round((currentStep / totalSteps) * 100)"
/>
```

---

### Card
Универсальная карточка с настраиваемым padding.

**Props:**
- `padding` ('none' | 'sm' | 'md' | 'lg', optional) - размер внутренних отступов
  - `none` - без отступов
  - `sm` - маленькие отступы (12px)
  - `md` - средние отступы (16px) - по умолчанию
  - `lg` - большие отступы (24px)

**Использование:**
```vue
<UiCard>
  <p>Контент с дефолтным padding</p>
</UiCard>

<UiCard padding="none">
  <div class="divide-y">
    <!-- Список без padding -->
  </div>
</UiCard>
```

---

### StatCard
Карточка для отображения статистики (специализированный Card).

**Props:**
- `label` (string) - заголовок
- `value` (string | number) - значение

**Использование:**
```vue
<UiStatCard label="Вес" value="70 кг" />
<UiStatCard label="BMI" value="22.5" />
```

---

## Стилевая система

Все компоненты используют единую минималистичную цветовую схему:

**Цвета:**
- Основной текст: `text-gray-900`
- Вторичный текст: `text-gray-500`, `text-gray-700`
- Границы: `border-gray-200`, `border-gray-300`
- Фон: `bg-gray-50`, `bg-white`
- Акцент: `bg-gray-900` (черный)
- Ошибки: `border-red-500`, `text-red-500`

**Скругления:**
- Inputs, Buttons, Cards: `rounded-md` (6px)
- ProgressBar: `rounded-full`

**Размеры:**
- Текст: `text-xs` (12px), `text-sm` (14px), `text-base` (16px)
- Padding: `p-3` (12px), `p-4` (16px)
- Gap: `gap-3` (12px), `gap-4` (16px)

**Transitions:**
Все интерактивные элементы используют `transition` для плавных переходов.

---

## Автоимпорт

Все компоненты автоматически доступны в проекте благодаря Nuxt auto-imports:

```vue
<!-- Вместо -->
import UiButton from '~/components/ui/Button.vue'

<!-- Просто используйте -->
<UiButton>Click me</UiButton>
```

---

## Примеры комбинирования

**Форма логина:**
```vue
<form @submit.prevent="handleSubmit" class="space-y-5">
  <UiInput
    v-model="form.email"
    label="Email"
    type="email"
    :error="errors.email"
    required
  />

  <UiInput
    v-model="form.password"
    label="Пароль"
    type="password"
    :error="errors.password"
    required
  />

  <UiButton type="submit" variant="primary" full-width>
    Войти
  </UiButton>
</form>
```

**Dashboard статистика:**
```vue
<div class="grid grid-cols-2 gap-4">
  <UiStatCard label="Вес" value="70 кг" />
  <UiStatCard label="Калории" value="2000 ккал" />
</div>

<UiCard>
  <div class="space-y-3">
    <h3>Прогресс</h3>
    <UiProgressBar percentage="60" label="Калории" />
  </div>
</UiCard>
```

**Многошаговая форма:**
```vue
<UiProgressBar :percentage="currentStep / totalSteps * 100" />

<UiRadioGroup
  v-model="selectedGoal"
  :options="goals"
/>

<div class="flex gap-3">
  <UiButton variant="secondary" @click="back">
    Назад
  </UiButton>
  <UiButton variant="primary" @click="next">
    Далее
  </UiButton>
</div>
```
