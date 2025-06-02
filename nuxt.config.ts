// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  ssr: false,

  app: {
    layoutTransition: { name: 'layout', mode: 'out-in' },
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=0',
      htmlAttrs: {
        lang: 'es',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: 'https://supernovaapps.com.mx/supernova-apps-isotipo-color.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Onest:wght@100..900&display=swap',
        },
      ],
    },
  },

  // Agregamos las configuraciones que faltan del archivo nuxt.config.js
  plugins: [
    '~/plugins/axios.ts',
    '~/plugins/bootstrap.client.ts'
  ],

  css: [
    'bootstrap/dist/css/bootstrap.min.css'
  ],

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxtjs/i18n'
  ],

  i18n: {
    locales: [
      {
        code: 'es',
        iso: 'es-ES',
        name: 'Español',
        file: 'es.json'
      },
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
        file: 'en.json'
      }
    ],
    defaultLocale: 'es',
    strategy: 'no_prefix',
    lazy: true,
    langDir: 'locales/',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: process.env.TRANSLATION_COOKIE || 'i18n_redirected',
      redirectOn: 'root',
      cookieSecure: process.env.ENVIRONMENT === 'production',
      cookieDomain: null,
      alwaysRedirect: true,
      fallbackLocale: 'es'
    }
  },

  devServer: {
    host: process.env.HOST || '127.0.0.1',
    port: parseInt(`${process.env.PORT}`) || 3000,
  },

  runtimeConfig: {
    public: {
      HOST: process.env.HOST,
      PORT: process.env.PORT,
      ENVIRONMENT: process.env.ENVIRONMENT,
      NUXT_BASE_API_URL: process.env.BASE_API_URL,
      TRANSLATION_COOKIE: process.env.TRANSLATION_COOKIE,
    },
  },
});
