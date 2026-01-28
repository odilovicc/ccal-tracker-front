import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@pinia/nuxt',
    '@primevue/nuxt-module'
  ],

  primevue: {
    options: {
      unstyled: true
    }
  },
  css: ['./app/assets/css/global.css'],

  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL
    }
  },

  icon: {
    componentName: 'NuxtIcon'
  },

  ssr: false,

  nitro: {
    preset: 'static'
  },

  vite: {
    plugins: [
      tailwindcss()
    ]
  }
})