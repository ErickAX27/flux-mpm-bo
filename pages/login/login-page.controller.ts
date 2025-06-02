import { ref, defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { LoginController } from '@/src/features/auth/infrastructure/controllers/login.controller'

interface LoginControllerState {
  t: (key: string) => string
  email: Ref<string>
  password: Ref<string>
  error: Ref<string>
  handleLogin: () => Promise<void>
}

export const useLoginController = (): LoginControllerState => {
  const { t } = useI18n()
  const router = useRouter()
  const email = ref('')
  const password = ref('')
  const error = ref('')
  const loginController = new LoginController()

  const handleLogin = async (): Promise<void> => {
    try {
      const response = await loginController.login(email.value, password.value)
      const { token, user } = response.props
      if (token && user) {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        router.push('/dashboard')
      } else {
        throw new Error('Respuesta de autenticación inválida')
      }
    } catch (err: unknown) {
      error.value = t('invalid_credentials')
      console.error('Error en login:', err)
    }
  }

  return {
    email,
    password,
    error,
    handleLogin,
    t
  }
}

export default defineComponent({
  name: 'LoginPage',
  setup() {
    const { t, email, password, error, handleLogin } = useLoginController()
    
    return {
      t,
      email,
      password,
      error,
      login: handleLogin
    }
  }
})

