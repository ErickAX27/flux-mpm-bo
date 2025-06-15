export default defineComponent({
  name: 'LanguageSwitcherController',
  setup() {
    const { locale, locales, setLocale } = useI18n()
    const currentLocale = ref(locale.value)

    const availableLocales = computed(() => {
      return locales.value.map((l) => ({
        code: l.code,
        name: l.name
      }))
    })

    const onChange = (): void => {
      setLocale(currentLocale.value)
    }

    return {
      availableLocales,
      currentLocale,
      onChange
    }
  }
})
