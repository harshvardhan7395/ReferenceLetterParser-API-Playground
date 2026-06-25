// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: [
    'bootstrap/dist/css/bootstrap.min.css'
  ],
  app: {
    head: { title: 'ZeugnisParser API Playground' }
  },
  vite: {
    assetsInclude: ['**/*.yaml'],
    optimizeDeps: {
      include: ['@scalar/api-reference']
    }
  }
})
