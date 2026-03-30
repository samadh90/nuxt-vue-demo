// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  runtimeConfig: {
    apiSecret: process.env.API_SECRET,
  },
  typescript: {
    strict: true,
    typeCheck: false,
  },
  experimental: {
    appManifest: false,
  },
  devServer: {
    port: 3000,
  },
})
