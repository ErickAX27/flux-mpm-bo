import {
  initTheme,
  toggleTheme,
  getCurrentTheme,
  setTheme
} from '~/src/shared/domain/styles/theme-switcher'

export default defineComponent({
  name: 'DefaultLayout',
  setup() {
    const currentTheme = ref<string>('')

    onMounted(() => {
      initTheme()
      currentTheme.value = getCurrentTheme()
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
      currentTheme,
      toggleThemeHandler,
      setSystemThemeHandler
    }
  }
})
