import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { initTheme } from '~/src/shared/domain/styles/theme-switcher'
import { ReadWorkspaceController } from '@/src/features/workspaces/infrastructure/controllers/read-workspace.controller'

interface User {
  id: number;
  email: string;
}

interface Workspace {
  id: number;
  name: string;
  description?: string;
}

interface DashboardController {
  t: (key: string) => string;
  user: Ref<User | null>;
  toastEmail: Ref<string>;
  handleLogout: () => void;
  workspaces: Ref<Workspace[]>;
  selectedWorkspaceId: Ref<number | null>;
  isLoadingWorkspaces: Ref<boolean>;
  handleWorkspaceChange: (workspaceId: number) => void;
}

export const useDashboardController = (): DashboardController => {
  const { t } = useI18n()
  const router = useRouter()
  const user = ref<User | null>(null)
  const toastEmail = ref('')

  const workspaces = ref<Workspace[]>([])
  const selectedWorkspaceId = ref<number | null>(null)
  const isLoadingWorkspaces = ref(false)

  const workspaceController = new ReadWorkspaceController()

  onMounted(() => {
    initTheme()
    const storedWorkspaceId = getSelectedWorkspaceFromStorage()
    if (storedWorkspaceId) {
      selectedWorkspaceId.value = storedWorkspaceId
    }
    fetchWorkspaces()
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

  /**
   * Obtiene la lista de workspaces disponibles
   */
  const fetchWorkspaces = async (): Promise<void> => {
    try {
      isLoadingWorkspaces.value = true
      const response = await workspaceController.getWorkspaces()
      workspaces.value = response
      if (!selectedWorkspaceId.value && response.length > 0) {
        setSelectedWorkspace(response[0].id)
      }
    } catch (error) {
      console.error('Error fetching workspaces:', error)
      workspaces.value = []
    } finally {
      isLoadingWorkspaces.value = false
    }
  }

  /**
   * Establece el workspace seleccionado y lo guarda en localStorage
   */
  const setSelectedWorkspace = (workspaceId: number): void => {
    selectedWorkspaceId.value = workspaceId
    localStorage.setItem('selectedWorkspaceId', workspaceId.toString())
  }

  /**
   * Obtiene el workspace seleccionado del localStorage
   */
  const getSelectedWorkspaceFromStorage = (): number | null => {
    const stored = localStorage.getItem('selectedWorkspaceId')
    return stored ? parseInt(stored, 10) : null
  }

  /**
   * Maneja el cambio de workspace
   */
  const handleWorkspaceChange = (workspaceId: number): void => {
    setSelectedWorkspace(workspaceId)
    // Recargar la página para actualizar todas las consultas
    window.location.reload()
  }

  return {
    t,
    user,
    toastEmail,
    handleLogout,
    workspaces,
    selectedWorkspaceId,
    isLoadingWorkspaces,
    handleWorkspaceChange
  }
}
