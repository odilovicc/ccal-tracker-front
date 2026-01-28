## Frontend (Nuxt 3 + Vue 3)

Клиентская часть для Laravel API на Nuxt 3.

### Технологии
- Nuxt 3 (Vue 3, TypeScript)
- Pinia (`app/stores/auth.ts`)
- Middleware авторизации (`app/middleware/auth.global.ts`)

### Запуск
- **Установка**: `npm install`
- **Dev‑режим**: `npm run dev`
- **Сборка**: `npm run build`
- **Preview**: `npm run preview`

### API
URL бекенда настраивается в `.env` (пример):

```env
NUXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```