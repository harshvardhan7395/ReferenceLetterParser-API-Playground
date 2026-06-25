import { ApiReference } from '@scalar/api-reference'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('ScalarApiReference', ApiReference)
})
