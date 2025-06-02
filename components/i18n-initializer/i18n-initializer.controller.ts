import { defineComponent, onMounted } from 'vue'
import { useRuntimeConfig } from '#app'
import { useI18n } from 'vue-i18n'

export default defineComponent({
  name: 'I18nInitializerController',
  setup() {
    const config = useRuntimeConfig()
    // Aseguramos que cookieKey sea string usando una aserción de tipo
    const cookieKey = (config.public.TRANSLATION_COOKIE as string) || 'i18n_locale'
    
    // Tipo explícito con generic y opciones seguras
    const savedLocale = useCookie<string>(cookieKey, {
      maxAge: 60 * 60 * 24 * 365,
      path: '/',
      sameSite: 'lax',
      secure: true // Recomendado en producción
    })

    onMounted(() => {
      try {
        const { locale } = useI18n()
        if (savedLocale.value && ['es', 'en'].includes(savedLocale.value)) {
          locale.value = savedLocale.value as 'es' | 'en'
        }
      } catch (error) {
        return {mensaje: 'falla de sistema de idiomas', error: error}
      }
    })

    return {}
  }
})
