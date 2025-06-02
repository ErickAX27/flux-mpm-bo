export default {
  plugins: [
    '~/plugins/axios.ts',
    '~/plugins/bootstrap.client.ts'
  ],
  router: {
    middleware: ['auth']
  },
  css: ['bootstrap/dist/css/bootstrap.min.css'],
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxtjs/i18n'
  ],
  i18n: {
    locales: [
      { code: 'es', iso: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'es',
    strategy: 'no_prefix',
    lazy: true,
    langDir: 'locales/',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      alwaysRedirect: true,
      fallbackLocale: 'es'
    }
  }
} 
