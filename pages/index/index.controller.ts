import {
  initTheme,
  toggleTheme,
  getCurrentTheme,
  setTheme
} from '~/src/shared/domain/styles/theme-switcher'

export default defineComponent({
  name: 'Login',
  setup() {
    const titlePage = 'Login'
    const welcomeMessage = ref<string>('Welcome to the page')
    const currentTheme = ref<string>('')

    onMounted(() => {
      initTheme()
      currentTheme.value = getCurrentTheme()
    })

    useHead({
      title: titlePage
    })

    const toggleThemeHandler = (): void => {
      toggleTheme()
      currentTheme.value = getCurrentTheme()
    }

    const setSystemThemeHandler = (): void => {
      setTheme('system')
      currentTheme.value = getCurrentTheme()
    }

    return {
      welcomeMessage,
      currentTheme,
      toggleThemeHandler,
      setSystemThemeHandler
    }
  }
})
