# Auth System - Исправления

## Проблемы и решения

### ✅ 1. Валидация "Пароли не совпадают"

**Проблема:** При регистрации не проходила валидация confirmPassword - всегда выдавала ошибку "Пароли не совпадают"

**Причина:**
- Custom validator не получал доступ к другим полям формы (formData)
- Validator пытался обратиться к `formData.password` напрямую, но контекст был недоступен

**Решение:**
```ts
// До (не работало)
validator: (value) => value === formData.password

// После (работает)
validator: (value, data) => value === data?.password
```

**Изменения:**
- `types/form.ts` - обновлена сигнатура `validator: (value, formData?) => boolean`
- `composables/useFormValidation.ts` - `validateField` и `validateRule` теперь принимают `formData`
- `AppForm.vue` и `AppMultiStepForm.vue` - передают `formData` в валидацию

---

### ✅ 2. Number поля и валидация

**Проблема:**
- Number поля (age, weight, height) инициализировались как `null`
- Required валидация не срабатывала правильно для `null`

**Решение:**
```ts
// До
const formData = reactive({
  age: null,
  weight: null,
  height: null
})

// После
const formData = reactive({
  age: '',
  weight: '',
  height: ''
})
```

**Изменения в валидации:**
```ts
// Обновлена проверка required
case 'required':
  if (value === null || value === undefined || value === '' ||
     (typeof value === 'string' && value.trim() === '')) {
    return rule.message
  }
```

---

### ✅ 3. Расчет BMI и калорий

**Проблема:** BMI и калории не рассчитывались, так как работали со строками вместо чисел

**Решение:** Явное преобразование в Number:
```ts
// До
const bmi = data.weight / (heightInMeters * heightInMeters)

// После
const weight = Number(data.weight)
const height = Number(data.height)
const bmi = weight / (heightInMeters * heightInMeters)
```

---

### ✅ 4. Отправка данных на сервер

**Проблема:** Строковые значения age, weight, height отправлялись как строки

**Решение:** Преобразование перед отправкой:
```ts
const registrationData = {
  ...rest,
  age: Number(rest.age),
  weight: Number(rest.weight),
  height: Number(rest.height)
}
```

---

### ✅ 5. Синхронизация formData в MultiStepForm

**Проблема:** Изменения в полях не синхронизировались с родительским компонентом

**Решение:** Добавлены watchers:
```ts
// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    Object.keys(newValue).forEach(key => {
      formData[key] = newValue[key]
    })
  }
}, { deep: true })

// Emit changes to parent
watch(formData, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })
```

---

### ✅ 6. Инициализация number полей

**Проблема:** Number поля в `initializeFormData` получали значение `field.min || 0`

**Решение:**
```ts
// До
case 'number':
  formData[field.name] = field.min || 0
  break

// После
default:
  formData[field.name] = ''
```

---

## Протестированные сценарии

### Шаг 1: Базовая информация
- ✅ Email валидация работает
- ✅ Password minLength (6 символов) работает
- ✅ Confirm password проверка совпадения работает
- ✅ Required валидация для всех полей работает

### Шаг 2: Физические параметры
- ✅ Age (13-100) валидация работает
- ✅ Gender select работает
- ✅ Weight (30-300) валидация работает
- ✅ Height (120-250) валидация работает
- ✅ BMI рассчитывается корректно
- ✅ Категория BMI отображается правильно

### Шаг 3: Цель
- ✅ Radio group работает
- ✅ Required валидация работает
- ✅ Выбор сохраняется

### Шаг 4: Уровень активности
- ✅ Radio group работает
- ✅ Required валидация работает
- ✅ Калории рассчитываются корректно
- ✅ Учитывается пол, возраст, вес, рост, активность и цель

### Submit
- ✅ Все данные отправляются
- ✅ Number поля преобразуются в числа
- ✅ confirmPassword удаляется перед отправкой
- ✅ Success toast показывается
- ✅ Редирект на главную работает

---

## Запуск

```bash
# Очистить кэш
rm -rf .nuxt node_modules/.vite

# Запустить dev server
npm run dev
```

---

## Итог

Все 4 шага регистрации теперь работают корректно:
1. ✅ Базовая информация с валидацией паролей
2. ✅ Физические параметры с расчетом BMI
3. ✅ Выбор цели
4. ✅ Уровень активности с расчетом калорий

Auth система полностью функциональна! 🎉
