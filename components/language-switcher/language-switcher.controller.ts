export default defineComponent({
  name: 'LanguageSwitcherController',
  setup() {

    const { locale, locales, setLocale } = useI18n()
    const config = useRuntimeConfig()
    const currentLocale = ref(locale.value)

    const availableLocales = computed(() => {
      return locales.value.map(l => ({
        code: l.code,
        name: l.name
      }))
    })

    // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
    const onChange = () => {
      const cookieKey = config.public.TRANSLATION_COOKIE
      setLocale(currentLocale.value)
      useCookie(cookieKey).value = currentLocale.value
    }

    return {
      availableLocales,
      currentLocale,
      onChange
    }
  }
})
