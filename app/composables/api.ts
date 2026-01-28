import { useStorageAsync } from "@vueuse/core"
import type { IAnyObject } from "~/types/misc"

export const useApi = () => {

    const fetchData = async (endpoint: string, body: IAnyObject = {}, method: 'GET' | 'POST' | 'DELETE' = 'GET') => {
        const config = useRuntimeConfig()
        const baseURL = config.public.apiUrl

        const res = await $fetch(`${baseURL}/${endpoint}`, {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: method !== 'GET' ? body : undefined,
            params: method === 'GET' ? body : undefined,
            credentials: 'include',
        })

        return res
    }

    const fetchDataClient = async (endpoint: string, body: IAnyObject = {}, method: 'GET' | 'POST' | 'DELETE' = 'GET') => {
        const config = useRuntimeConfig()
        const baseURL = config.public.apiUrl

        const token = await useStorageAsync('auth_token', '')

        const res = await $fetch(`${baseURL}/${endpoint}`, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token.value}`,
            },
            body: method !== 'GET' ? body : undefined,
            params: method === 'GET' ? body : undefined,
            credentials: 'include',
        })

        return res
    }

    return {
        fetchData,
        fetchDataClient,
    }
}