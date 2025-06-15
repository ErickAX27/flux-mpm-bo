import { ref } from 'vue'
import { PassRecoveryController } from '@/src/features/auth/infrastructure/controllers/pass-recovery.controller'

interface RecuperarController {
  t: (key: string) => string;
  email: Ref<string>;
  error: Ref<string>;
  success: Ref<string>;
  requestPassRecovery: () => Promise<void>;
}

export const useRecuperarController = (): RecuperarController => {
  const { t } = useI18n()
  const email = ref('')
  const error = ref('')
  const success = ref('')
  const passRecoveryController = new PassRecoveryController()

  const requestPassRecovery = async (): Promise<void> => {
    try {
      await passRecoveryController.requestPassRecovery(email.value)
      success.value = t('email_sent')
      error.value = ''
    } catch (err: unknown) {
      error.value = t('email_failure')
      success.value = ''
      console.error(t('email_failure'), err)
    }
  }

  return {
    t,
    email,
    error,
    success,
    requestPassRecovery
  }
}
