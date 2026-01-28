# Composables Documentation

## useToast

Composable для отображения уведомлений пользователю.

### Проблема с именем `error`

⚠️ **ВАЖНО:** При использовании `useToast` **не деструктурируйте** `error` напрямую, так как это имя может конфликтовать с глобальными переменными JavaScript.

### ❌ Неправильно:
```ts
const { success, error } = useToast()
error('Произошла ошибка') // Может не работать!
```

### ✅ Правильно:
```ts
// Используйте алиас при деструктуризации
const { success, error: showError } = useToast()

showError('Произошла ошибка') // Работает!
success('Успешно!')
```

### Методы

**`success(message: string, duration?: number)`**
- Показывает успешное уведомление (зеленое)
- По умолчанию 3000ms

**`error(message: string, duration?: number)`**
- Показывает уведомление об ошибке (красное)
- По умолчанию 3000ms
- ⚠️ Используйте с алиасом: `error: showError`

**`warning(message: string, duration?: number)`**
- Показывает предупреждение (желтое)
- По умолчанию 3000ms

**`info(message: string, duration?: number)`**
- Показывает информационное уведомление (синее)
- По умолчанию 3000ms

### Примеры использования

**Форма логина:**
```vue
<script setup>
const { success, error: showError } = useToast()
const { authorize } = useAuthStore()

function handleSubmit() {
  authorize(form)
    .then(() => {
      success('Вы успешно авторизованы!')
      navigateTo('/')
    })
    .catch((err) => {
      showError('Ошибка авторизации. Проверьте правильность данных.')
    })
}
</script>
```

**Форма регистрации:**
```vue
<script setup>
const { success, error: showError } = useToast()

const validateStep = () => {
  if (!formData.email) {
    showError('Заполните email')
    return false
  }
  if (formData.password !== formData.confirmPassword) {
    showError('Пароли не совпадают')
    return false
  }
  return true
}

function handleSubmit() {
  if (!validateStep()) return

  register(formData)
    .then(() => {
      success('Регистрация прошла успешно!')
      navigateTo('/')
    })
    .catch(() => {
      showError('Ошибка регистрации. Попробуйте еще раз.')
    })
}
</script>
```

**Различные типы уведомлений:**
```vue
<script setup>
const { success, error: showError, warning, info } = useToast()

// Успех
success('Данные сохранены')

// Ошибка
showError('Не удалось загрузить данные')

// Предупреждение
warning('Ваша сессия истекает через 5 минут')

// Информация
info('Новое обновление доступно')

// С кастомной длительностью (5 секунд)
success('Важное сообщение', 5000)
</script>
```

### Внутренняя реализация

Toast управляется через reactive массив `toasts`, который автоматически обновляет UI через компонент `Toast.vue`.

Каждое уведомление:
- Автоматически удаляется через заданное время (по умолчанию 3000ms)
- Имеет уникальный ID
- Может быть закрыто вручную нажатием на крестик
- Показывается в правом верхнем углу экрана

### Стилизация

Уведомления используют минималистичную цветовую схему:
- **Success**: зеленый (`border-green-200`, `bg-green-50`)
- **Error**: красный (`border-red-200`, `bg-red-50`)
- **Warning**: желтый (`border-yellow-200`, `bg-yellow-50`)
- **Info**: синий (`border-blue-200`, `bg-blue-50`)

### Лучшие практики

1. **Всегда используйте алиас для error:**
   ```ts
   const { error: showError } = useToast()
   ```

2. **Короткие и понятные сообщения:**
   ```ts
   success('Данные сохранены') // ✅
   success('Ваши данные были успешно сохранены в базу данных') // ❌ слишком длинно
   ```

3. **Используйте правильный тип:**
   ```ts
   showError('Ошибка сети') // ✅ для ошибок
   warning('Заполните все поля') // ✅ для предупреждений
   info('Данные обновляются...') // ✅ для информации
   ```

4. **Не показывайте слишком много toast одновременно:**
   ```ts
   // ❌ Плохо
   showError('Ошибка 1')
   showError('Ошибка 2')
   showError('Ошибка 3')

   // ✅ Хорошо
   showError('Обнаружено 3 ошибки. Проверьте форму.')
   ```
