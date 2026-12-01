export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  routeRules: {
    '/': { redirect: '/registro' }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'es'
      },
      title: 'Registro de usuario'
    }
  }
})
