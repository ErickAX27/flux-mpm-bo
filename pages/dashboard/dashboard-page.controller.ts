import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { initTheme } from '~/src/shared/domain/styles/theme-switcher'

interface User {
  id: number;
  email: string;
}

interface DashboardController {
  t: (key: string) => string;
  user: Ref<User | null>;
  toastEmail: Ref<string>;
  handleLogout: () => void;
}

export const useDashboardController = (): DashboardController => {
  const { t } = useI18n()
  const router = useRouter()
  const user = ref<User | null>(null)
  const toastEmail = ref('')

  onMounted(() => {
    initTheme()
  })

  // Obtener usuario del localStorage (ya lo guarda login.vue)
  if (typeof window !== 'undefined') {
    const userData = localStorage.getItem('user')
    if (userData) {
      try {
        user.value = JSON.parse(userData)
        toastEmail.value = user.value?.email || ''
      } catch (_error) {
        user.value = null
        console.error(_error)
      }
    }
  }

  const handleLogout = (): void => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  return {
    t,
    user,
    toastEmail,
    handleLogout
  }
}
