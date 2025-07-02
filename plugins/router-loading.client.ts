import { useGlobalLoading } from '@/composables/use-global-loading'

export default defineNuxtPlugin(() => {
  const { showLoading, hideLoading } = useGlobalLoading()
  const router = useRouter()

  router.beforeEach((to, from, next) => {
    showLoading()
    next()
  })

  router.afterEach(() => {
    // Pequeño delay para que la animación se vea
    setTimeout(() => hideLoading(), 400)
  })
}) 
