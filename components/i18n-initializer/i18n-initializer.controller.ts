export default defineComponent({
  name: 'I18nInitializerController',
  setup() {

    const { setLocale } = useI18n()
    const config = useRuntimeConfig()

    // Obtener el idioma guardado en la cookie
    const cookieKey = config.public.TRANSLATION_COOKIE
    const savedLocale = useCookie(cookieKey).value

    // Si hay un idioma guardado y es válido, establecerlo
    onMounted(() => {
      if (savedLocale && (savedLocale === 'es' || savedLocale === 'en')) {
        setLocale(savedLocale)
      }
    })

    return {
    }
  }
})
