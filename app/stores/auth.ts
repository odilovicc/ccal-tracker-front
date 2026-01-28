import { ref } from "vue";
import { useStorage } from "@vueuse/core";
import { defineStore } from "pinia";
import type { AuthRegisterFields } from "~/types/auth";

export const useAuthStore = defineStore('auth', () => {

    const tokenStorage = useStorage('auth_token', '')
    const isAuthenticated = ref<boolean>(Boolean(tokenStorage.value));
    const {fetchData} = useApi()
    const userData = ref()

    const setAuthenticated = (value: boolean) => isAuthenticated.value = value;

    function authorize(_: AuthRegisterFields) {
        return new Promise((res, rej) => {
            fetchData('auth/login', _, 'POST')
                .then(async (data) => {
                    setAuthenticated(true)
                    tokenStorage.value = (data as any).access_token ?? ''
                    res(data)
                })
                .catch(rej)
        })
    }

    function register(_: AuthRegisterFields) {
        return new Promise((res, rej) => {
            fetchData('auth/register', _, 'POST')
                .then(async (data) => {
                    setAuthenticated(true)
                    tokenStorage.value = (data as any).access_token ?? (data as any).token ?? ''
                    res(data)
                })
                .catch(rej)
        })
    }

    function logout() {
        return new Promise((res, rej) => {
            fetchData('auth/logout', {
                token: tokenStorage.value
            }, 'POST')
                .then(async (data) => {
                    setAuthenticated(false)
                    tokenStorage.value = ''
                    console.log(data)
                    res(data)
                })
                .catch(rej)
        })
    }

    function getMe() {
        return new Promise((res, rej) => {
            fetchData('auth/me', {}, "GET")
                .then((data) => {
                    userData.value = data
                    res(userData)
                })
                .catch((err) => rej(err))
        })
    }

    return { isAuthenticated, setAuthenticated, authorize, register, logout, getMe }
})