export default defineNuxtRouteMiddleware((to) => {
    // Выполняем только на клиенте — токен лежит в localStorage
    if (!import.meta.client) return

    const isAuthRoute = to.path === '/auth/login' || to.path === '/auth/register' || to.path.startsWith('/auth/')

    const token = localStorage.getItem('auth_token') || ''
    const hasToken = Boolean(token)

    // синхронизируем store, чтобы состояние в UI совпадало
    const authStore = useAuthStore()
    authStore.setAuthenticated(hasToken)

    if (!hasToken && !isAuthRoute) {
        return navigateTo('/auth/login')
    }

    if (hasToken && isAuthRoute) {
        return navigateTo('/')
    }

    return true
})