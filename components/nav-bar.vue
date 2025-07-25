<template>
  <div
    id="offcanvasWithBothOptions"
    class="offcanvas offcanvas-start custom-offcanvas"
    data-bs-scroll="true"
    tabindex="-1"
    aria-labelledby="offcanvasWithBothOptionsLabel"
  >
    <div class="offcanvas-header">
      <h5 id="offcanvasWithBothOptionsLabel" class="offcanvas-title">Menú</h5>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
    </div>
    <div class="offcanvas-body d-flex flex-column gap-3">
      <ul class="navbar-nav flex-column gap-2">
        <li class="nav-item">
          <NuxtLink
            class="nav-link"
            :class="{ active: route.path === '/dashboard' }"
            to="/dashboard"
            aria-current="page"
          >
            <i class="bi bi-collection" /> {{ t('dashboard') }}
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink
            class="nav-link"
            :class="{ active: route.path === '/projects' }"
            to="/projects"
            aria-current="page"
          >
            <i class="bi bi-tools" /> {{ t('projects') }}
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink
            class="nav-link"
            :class="{ active: route.path === '/categories' }"
            to="/categories"
          >
            <i class="bi bi-boxes" /> {{ t('categories') }}
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink
            class="nav-link"
            :class="{ active: route.path === '/developers' }"
            to="/developers"
          >
            <i class="bi bi-code-slash" /> {{ t('developers') }}
          </NuxtLink>
        </li>
      </ul>
      <div class="d-flex align-items-center mt-3">
        <span class="me-2" style="font-size: 1rem"><i class="bi bi-box" /></span>
        <select
          class="form-select form-select-sm"
          style="width: 180px; min-width: 120px; max-width: 200px; font-size: 0.95rem"
          :value="selectedWorkspaceId"
          :disabled="isLoadingWorkspaces"
          @change="handleWorkspaceChange"
        >
          <option v-if="isLoadingWorkspaces" disabled>Cargando...</option>
          <option v-else-if="workspaces.length === 0" disabled>No hay workspaces</option>
          <option v-for="ws in workspaces as Workspace[]" :key="ws.id" :value="ws.id">
            {{ ws.name }}
          </option>
        </select>
        <button class="btn btn-outline-warning btn-sm ms-2" @click="showWorkspaceModal = true">
          <i class="bi bi-gear" />
        </button>
      </div>
      <!-- Modal de gestión de workspaces de Asana -->
      <div v-if="showWorkspaceModal" class="modal fade show d-block" tabindex="-1" style="background:rgba(0,0,0,0.3)">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ t('manage_asana_workspaces') }}</h5>
              <button type="button" class="btn-close" @click="closeWorkspaceModal" />
            </div>
            <div class="modal-body">
              <form @submit.prevent="handleCreateWorkspace">
                <div class="mb-2">
                  <label class="form-label">{{ t('add_workspace_from_asana') }}</label>
                  <select v-model="selectedAsanaWorkspaceGid" class="form-select" required>
                    <option value="" disabled>{{ t('select_asana_workspace_placeholder') }}</option>
                    <option v-for="ws in asanaWorkspacesToAdd" :key="ws.gid" :value="ws.gid">
                      {{ ws.name }} ({{ ws.gid }})
                    </option>
                  </select>
                </div>
                <button class="btn btn-primary w-100" :disabled="isCreatingWorkspace || !selectedAsanaWorkspaceGid">
                  <span v-if="isCreatingWorkspace" class="spinner-border spinner-border-sm me-2" role="status" />
                  {{ t('add_workspace') }}
                </button>
              </form>
              <hr>
              <h6>{{ t('registered_workspaces') }}</h6>
              <ul class="list-group">
                <li v-for="ws in workspaces" :key="ws.id" class="list-group-item d-flex justify-content-between align-items-center">
                  <span>{{ ws.name }}</span>
                  <button class="btn btn-danger btn-sm" :disabled="isDeletingWorkspaceId === ws.id" @click="openDeleteWorkspaceModal(ws)">
                    <span v-if="isDeletingWorkspaceId === ws.id" class="spinner-border spinner-border-sm me-2" role="status" />
                    {{ t('delete') }}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- Modal de confirmación de eliminación de workspace -->
      <div v-if="showDeleteModal" class="modal fade show d-block" tabindex="-1" style="background:rgba(0,0,0,0.3)">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header bg-danger text-white">
              <h5 class="modal-title">{{ t('confirm_deletion') }}</h5>
              <button type="button" class="btn-close btn-close-white" @click="showDeleteModal = false" />
            </div>
            <div class="modal-body">
              {{ t('confirm_delete_workspace', { name: workspaceToDelete?.name }) }}
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="showDeleteModal = false">{{ t('cancel') }}</button>
              <button
                class="btn btn-danger"
                :disabled="isDeletingWorkspaceId === workspaceToDelete?.id"
                @click="confirmDeleteWorkspace"
              >
                <span v-if="isDeletingWorkspaceId === workspaceToDelete?.id" class="spinner-border spinner-border-sm me-2" role="status" />
                {{ t('delete') }}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="dropdown user-dropdown d-flex align-items-center mt-3 d-lg-none">
        <span class="user-email me-2">{{ truncatedEmail }}</span>
        <button
          id="userDropdownOffcanvas"
          class="btn user-btn rounded-circle d-flex align-items-center justify-content-center"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          aria-haspopup="true"
        >
          <span class="user-initial">{{ userInitial }}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdownOffcanvas">
          <li>
            <button class="dropdown-item profile-drop" @click="openProfileModal">
              {{ t('profile') }}
            </button>
          </li>
          <li><hr class="dropdown-divider"></li>
          <li>
            <button class="dropdown-item text-danger" @click="handleLogout">
              {{ t('logout') }}
            </button>
          </li>
        </ul>
      </div>
      <div class="dropdown ajustes-dropdown mt-3 d-lg-none">
        <button
          id="ajustesDropdownOffcanvas"
          class="btn btn-outline-secondary"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          aria-haspopup="true"
        >
          <i class="bi bi-nut" />
        </button>
        <ul
          class="dropdown-menu dropdown-menu-end"
          aria-labelledby="ajustesDropdownOffcanvas"
          style="min-width: 220px"
        >
          <li class="px-3 py-2">
            <LanguageSwitcher />
          </li>
          <li><hr class="dropdown-divider"></li>
          <li class="px-3 py-2">
            <button
              class="btn w-100"
              :class="currentTheme === 'light' ? 'btn-dark' : 'btn-light'"
              @click="toggleThemeHandler"
            >
              <i :class="currentTheme === 'light' ? 'bi bi-moon' : 'bi bi-sun'" />
              {{ currentTheme === 'light' ? 'Oscuro' : 'Claro' }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <nav class="navbar navbar-expand-lg bg-body-tertiary custom-navbar">
    <div class="container-fluid d-flex align-items-center justify-content-between">
      <div class="d-flex align-items-center">
        <a class="navbar-brand d-flex align-items-center logo-link" href="/dashboard">
          <span class="logo-text"><NuxtLink class="logo-text" to="/dashboard" aria-current="page">FLUX</NuxtLink></span>
        </a>
        <button
          class="btn menu-btn ms-3"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasWithBothOptions"
          aria-controls="offcanvasWithBothOptions"
        >
          <i class="bi bi-list" />
        </button>
      </div>
      <div class="d-flex align-items-center ms-auto">
        <span class="user-email me-2 d-none d-lg-block">{{ truncatedEmail }}</span>
        <div class="dropdown user-dropdown d-none d-lg-flex align-items-center">
          <button
            id="userDropdownNavbar"
            class="btn user-btn rounded-circle d-flex align-items-center justify-content-center"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-haspopup="true"
          >
            <span class="user-initial">{{ userInitial }}</span>
          </button>
          <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdownNavbar">
            <li>
              <button class="dropdown-item profile-drop" @click="openProfileModal">
                {{ t('profile') }}
              </button>
            </li>
            <li><hr class="dropdown-divider"></li>
            <li>
              <button class="dropdown-item profile-drop" @click="openInviteUserModal">
                {{ t('invite_user') }}
              </button>
            </li>
            <li><hr class="dropdown-divider"></li>
            <li>
              <button class="dropdown-item text-danger" @click="handleLogout">
                {{ t('logout') }}
              </button>
            </li>
          </ul>
        </div>
        <div class="dropdown ajustes-dropdown d-none d-lg-block">
          <button
            id="ajustesDropdownNavbar"
            class="btn btn-outline-secondary"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-haspopup="true"
          >
            <i class="bi bi-nut" />
          </button>
          <ul
            class="dropdown-menu dropdown-menu-end"
            aria-labelledby="ajustesDropdownNavbar"
            style="min-width: 220px"
          >
            <li class="px-3 py-2">
              <LanguageSwitcher />
            </li>
            <li><hr class="dropdown-divider"></li>
            <li class="px-3 py-2">
              <button
                class="btn w-100"
                :class="currentTheme === 'light' ? 'btn-dark' : 'btn-light'"
                @click="toggleThemeHandler"
              >
                <i :class="currentTheme === 'light' ? 'bi bi-moon' : 'bi bi-sun'" />
                {{ currentTheme === 'light' ? 'Oscuro' : 'Claro' }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
  <!-- Profile Modal Integrated -->
  <div
    class="modal fade"
    :class="{ show: showProfileModal }"
    tabindex="-1"
    :style="{ display: showProfileModal ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ t('user_profile') }}</h5>
          <button type="button" class="btn-close" aria-label="Close" @click="closeProfileModal" />
        </div>
        <div class="modal-body">
          <div v-if="loadingPerson" class="d-flex justify-content-center align-items-center" style="min-height: 200px">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Cargando...</span>
            </div>
          </div>
          <div v-else-if="person">
            <form class="mb-3" @submit.prevent="handleEditPersonalInfo">
              <h6 class="fw">{{ t('personal_information') }}</h6>
              <div class="mb-2">
                <label class="form-label">{{ t('first_name') }}</label>
                <input 
                  v-model="editFirstName"
                  type="text"
                  class="form-control"
                  :placeholder="t('first_name')"
                  required
                >
              </div>
              <div class="mb-2">
                <label class="form-label">{{ t('last_name') }}</label>
                <input 
                  v-model="editLastName"
                  type="text"
                  class="form-control"
                  :placeholder="t('last_name')"
                  required
                >
              </div>
              <div class="mb-2">
                <label class="form-label">{{ t('second_last_name') }}</label>
                <input 
                  v-model="editSecondLastName"
                  type="text"
                  class="form-control"
                  :placeholder="t('second_last_name')"
                >
              </div>
              <div class="mb-2">
                <label class="form-label">{{ t('personal_email') }}</label>
                <input 
                  v-model="editPersonalEmail"
                  type="email"
                  class="form-control"
                  :placeholder="t('personal_email')"
                >
              </div>
              <div class="mb-2">
                <label class="form-label">{{ t('phone') }}</label>
                <input 
                  v-model="editPhone"
                  type="tel"
                  class="form-control"
                  :placeholder="t('phone')"
                >
              </div>
              <button class="btn btn-primary w-100" :disabled="isEditingPersonalInfo">{{ t('save') }}</button>
            </form>
            <form class="mb-3" @submit.prevent="handleEditEmail">
              <label class="form-label">{{ t('edit_email') }}</label>
              <div class="input-group">
                <input 
                  v-model="editEmail"
                  type="email"
                  class="form-control"
                  :placeholder="t('email')"
                  required
                >
                <button class="btn btn-primary" :disabled="isEditingEmail">{{ t('save') }}</button>
              </div>
            </form>
            <form class="mb-3" @submit.prevent="handleEditPassword">
              <label class="form-label">{{ t('current_password') }}</label>
              <div class="input-group mb-2">
                <input 
                  v-model="currentPassword"
                  type="password"
                  class="form-control"
                  :placeholder="t('current_password')"
                  required
                >
              </div>
              <label class="form-label">{{ t('new_password') }}</label>
              <div class="input-group mb-2">
                <input 
                  v-model="newPassword"
                  type="password"
                  class="form-control"
                  :placeholder="t('new_password')"
                  required
                >
              </div>
              <label class="form-label">{{ t('confirm_password') }}</label>
              <div class="input-group mb-2">
                <input 
                  v-model="confirmPassword"
                  type="password"
                  class="form-control"
                  :placeholder="t('confirm_password')"
                  required
                >
              </div>
              <button class="btn btn-primary w-100" :disabled="isEditingPassword">{{ t('save') }}</button>
            </form>
          </div>
          <div v-else class="alert alert-danger">No se pudo cargar la información del perfil</div>
          <hr>
        </div>
      </div>
    </div>
  </div>
  <!-- Modal para invitar usuario -->
  <div
    class="modal fade"
    :class="{ show: showInviteUserModal }"
    tabindex="-1"
    :style="{ display: showInviteUserModal ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ t('invite_user') }}</h5>
          <button type="button" class="btn-close" aria-label="Close" @click="closeInviteUserModal" />
        </div>
        <div class="modal-body">
          <form
            class="mb-3"
            @submit.prevent="handleInviteUser"
          >
            <label class="form-label">{{ t('invite_user') }}</label>
            <div class="input-group">
              <input
                v-model="inviteEmail"
                type="email"
                class="form-control"
                :placeholder="t('invite_user_placeholder')"
                required
              >
              <button class="btn btn-success" :disabled="isInvitingUser">{{ t('invite_user') }}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
  <div v-if="showProfileModal || showInviteUserModal" class="modal-backdrop fade show" />
  <div class="toast-container position-fixed bottom-0 end-0 p-3">
    <div
      ref="liveToast"
      class="toast align-items-center text-white border-0"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="d-flex">
        <div class="toast-body" />
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LanguageSwitcher from '@/components/language-switcher/language-switcher.vue'
import { initTheme, toggleTheme, getCurrentTheme } from '@/src/shared/domain/styles/theme-switcher'
import { pauseAndSaveAndResetTimerIfActive } from '@/composables/use-task-timer'
import { useI18n } from 'vue-i18n'
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { MeController } from '@/src/features/auth/infrastructure/controllers/me.controller'
import {
  PersonRepository,
  type Person
} from '@/src/features/auth/infrastructure/repositories/person.repository'
import { useRoute } from 'vue-router'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { navigateTo } from '#app'
import { ReadWorkspaceController } from '@/src/features/workspaces/infrastructure/controllers/read-workspace.controller'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import { Toast } from 'bootstrap'
import type { AxiosError } from 'axios'
import axios from 'axios'
const config = useRuntimeConfig()
const baseURL = config.public.NUXT_BASE_API_URL

defineOptions({})

const { t } = useI18n()
const meController = new MeController()
const logoutController = new LogoutController()
const email = ref('')
const route = useRoute()
const showProfileModal = ref(false)
const personId = ref<number>(0)
const isMenuOpen = ref(false)

const person = ref<Person | null>(null)
const loadingPerson = ref(true)
const personRepository = new PersonRepository()

interface Workspace {
  id: number;
  name: string;
  workspaceGid?: string;
  description?: string;
}

const workspaces = ref<Workspace[]>([])
const selectedWorkspaceId = ref<number | null>(null)
const isLoadingWorkspaces = ref(false)

const workspaceController = new ReadWorkspaceController()

const fetchPerson = async (): Promise<void> => {
  try {
    const personData = await personRepository.getPersonById(personId.value)
    if (personData) {
      person.value = personData
    } else {
      console.error('No se encontró la información de la persona')
    }
  } catch (error) {
    console.error('Error al obtener datos de la persona:', error)
  } finally {
    loadingPerson.value = false
  }
}

// Watch for modal open state to fetch person data
watch(showProfileModal, (newValue: boolean) => {
  if (newValue && personId.value) {
    loadingPerson.value = true
    fetchPerson().then(() => {
      editFirstName.value = person.value?.firstName || ''
      editLastName.value = person.value?.lastName || ''
      editSecondLastName.value = person.value?.secondLastName || ''
      editPersonalEmail.value = person.value?.personalEmail || ''
      editPhone.value = person.value?.phone ? String(person.value.phone) : ''
    })
    editEmail.value = email.value
  }
})

const currentTheme = ref<string>('')

onMounted(async () => {
  initTheme()
  currentTheme.value = getCurrentTheme()
  try {
    const currentUser = await meController.me()
    if (currentUser?.props?.user) {
      const user = currentUser.props.user
      email.value = user.email
      personId.value = Number(user.personId) || 0
    }
  } catch (error) {
    console.error('Error al obtener datos del usuario:', error)
  }
  fetchWorkspaces()
})

const userInitial = computed((): string =>
  email.value ? email.value.charAt(0).toUpperCase() : 'U'
)

const truncatedEmail = computed((): string => {
  const currentEmail = email.value || ''
  const maxLength = 20
  return currentEmail.length > maxLength
    ? `${currentEmail.substring(0, maxLength)}...`
    : currentEmail
})

const openProfileModal = (): void => {
  showProfileModal.value = true
  loadingPerson.value = true
  person.value = null
}

const closeProfileModal = (): void => {
  showProfileModal.value = false
  person.value = null // Clear person data on close
  loadingPerson.value = true // Reset loading state
}

const handleLogout = async (): Promise<void> => {
  // Verificar si hay un timer activo
  const timerActive = await pauseAndSaveAndResetTimerIfActive()
  if (timerActive) {
    const confirmed = window.confirm(t('timer_active_logout_confirm') || 'You have an active timer. Do you want to pause and save it before logging out?')
    if (!confirmed) return
    // Ya se pausó y guardó arriba
  }
  try {
    await logoutController.logout()
    navigateTo('/login')
  } catch (error) {
    console.error('Error during logout:', error)
    // Manejar error silenciosamente
  }
}

const closeMenu = (): void => {
  isMenuOpen.value = false
}

const handleClickOutside = (event: MouseEvent): void => {
  const target = event.target as HTMLElement
  if (!target.closest('.menu-container')) {
    closeMenu()
  }
}

const handleKeyDown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeyDown)
})

const toggleThemeHandler = (): void => {
  toggleTheme()
  currentTheme.value = getCurrentTheme()
}

const fetchWorkspaces = async (): Promise<void> => {
  isLoadingWorkspaces.value = true
  try {
    const response = await workspaceController.getWorkspaces()
    workspaces.value = response
    // Si no hay workspace seleccionado, seleccionar el primero
    const stored = localStorage.getItem('selectedWorkspaceId')
    if (stored) {
      selectedWorkspaceId.value = parseInt(stored, 10)
    } else if (response.length > 0) {
      setSelectedWorkspace(response[0].id)
    }
  } catch (error) {
    console.error('Error fetching workspaces:', error)
  } finally {
    isLoadingWorkspaces.value = false
  }
}

const setSelectedWorkspace = (workspaceId: number): void => {
  selectedWorkspaceId.value = workspaceId
  localStorage.setItem('selectedWorkspaceId', workspaceId.toString())
}

const handleWorkspaceChange = (event: Event): void => {
  const target = event.target as HTMLSelectElement
  if (target) {
    setSelectedWorkspace(Number(target.value))
    window.location.reload()
  }
}

const showWorkspaceModal = ref(false)
const asanaWorkspaces = ref<{ gid: string; name: string; resourceType: string }[]>([])
const asanaWorkspacesToAdd = ref<{ gid: string; name: string; resourceType: string }[]>([])
const selectedAsanaWorkspaceGid = ref('')
const isLoadingAsanaWorkspaces = ref(false)
const isCreatingWorkspace = ref(false)
const isDeletingWorkspaceId = ref<number|null>(null)
const workspaceToDelete = ref<{ id: number; name: string } | null>(null)
const showDeleteModal = ref(false)

const closeWorkspaceModal = (): void => {
  showWorkspaceModal.value = false
  selectedAsanaWorkspaceGid.value = ''
  asanaWorkspaces.value = []
  asanaWorkspacesToAdd.value = []
}

const asanaApi = createAxiosInstance('asana')

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

onMounted(() => {
  // Inicializar toast
  const toastElement = document.querySelector('.toast')
  if (toastElement) {
    toastInstance = new Toast(toastElement)
  }
})

const showToast = (message: string, bgClass: string): void => {
  if (liveToast.value) {
    const toastElement = liveToast.value
    toastElement.classList.remove('bg-success', 'bg-danger', 'bg-warning', 'bg-info', 'bg-primary', 'bg-secondary', 'bg-dark', 'bg-light')
    toastElement.classList.add(bgClass)
    const toastBody = toastElement.querySelector('.toast-body')
    if (toastBody) {
      toastBody.textContent = message
    }
    if (toastInstance) {
      toastInstance.show()
    }
  }
}

const fetchAsanaWorkspaces = async (): Promise<void> => {
  isLoadingAsanaWorkspaces.value = true
  try {
    const res = await asanaApi.get('/workspaces')
    asanaWorkspaces.value = res.data.workspaces
    // Filtrar los que ya están guardados
    const existingGids = workspaces.value.map(ws => String(ws.workspaceGid))
    asanaWorkspacesToAdd.value = asanaWorkspaces.value.filter(ws => !existingGids.includes(ws.gid))
  } catch {
    asanaWorkspaces.value = []
    asanaWorkspacesToAdd.value = []
    showToast(t('asana_workspaces_fetch_error'), 'bg-danger')
  } finally {
    isLoadingAsanaWorkspaces.value = false
  }
}

watch(showWorkspaceModal, (val) => {
  if (val) fetchAsanaWorkspaces()
})

const handleCreateWorkspace = async (): Promise<void> => {
  if (!selectedAsanaWorkspaceGid.value) return
  isCreatingWorkspace.value = true
  try {
    const ws = asanaWorkspacesToAdd.value.find(w => w.gid === selectedAsanaWorkspaceGid.value)
    if (!ws) return
    await workspaceController.createWorkspace(ws.name, ws.gid)
    await fetchWorkspaces()
    await fetchAsanaWorkspaces()
    selectedAsanaWorkspaceGid.value = ''
    showToast(t('workspace_added_success'), 'bg-success')
  } catch {
    showToast(t('workspace_add_error'), 'bg-danger')
  } finally {
    isCreatingWorkspace.value = false
  }
}

const openDeleteWorkspaceModal = (ws: { id: number; name: string }): void => {
  workspaceToDelete.value = ws
  showDeleteModal.value = true
}

const confirmDeleteWorkspace = async (): Promise<void> => {
  if (!workspaceToDelete.value) return
  isDeletingWorkspaceId.value = workspaceToDelete.value.id
  try {
    await workspaceController.deleteWorkspace(workspaceToDelete.value.id)
    await fetchWorkspaces()
    await fetchAsanaWorkspaces()
    showToast(t('workspace_deleted_success'), 'bg-success')
    showDeleteModal.value = false
    workspaceToDelete.value = null
  } catch {
    showToast(t('workspace_delete_error'), 'bg-danger')
  } finally {
    isDeletingWorkspaceId.value = null
  }
}

const inviteEmail = ref('')
const isInvitingUser = ref(false)
const editEmail = ref('')
const isEditingEmail = ref(false)

function isAxiosError(error: unknown): error is AxiosError {
  return typeof error === 'object' && error !== null && 'isAxiosError' in error
}

const handleInviteUser = async (): Promise<void> => {
  if (!inviteEmail.value) return
  isInvitingUser.value = true
  try {
    const usersApi = createAxiosInstance('users')
    await usersApi.post('/invite', { email: inviteEmail.value })
    showToast(t('invite_user_success'), 'bg-success')
    inviteEmail.value = ''
  } catch (error: unknown) {
    if (isAxiosError(error) && error.response?.status === 400) {
      showToast(t('invite_user_error'), 'bg-danger')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isInvitingUser.value = false
  }
}

const handleEditPersonalInfo = async (): Promise<void> => {
  isEditingPersonalInfo.value = true
  try {
    await personRepository.updatePerson(personId.value, {
      firstName: editFirstName.value,
      lastName: editLastName.value,
      secondLastName: editSecondLastName.value,
      personalEmail: editPersonalEmail.value,
      phone: editPhone.value ? String(editPhone.value) : undefined
    })
    showToast(t('personal_info_update_success'), 'bg-success')
    await fetchPerson()
  } catch {
    showToast(t('personal_info_update_error'), 'bg-danger')
  } finally {
    isEditingPersonalInfo.value = false
  }
}

const handleEditEmail = async (): Promise<void> => {
  if (!editEmail.value || editEmail.value === email.value) return
  isEditingEmail.value = true
  try {
    const usersApi = createAxiosInstance('users')
    await usersApi.put(`/${personId.value}/update-email/`, { email: editEmail.value })
    showToast(t('edit_email_success'), 'bg-success')
    email.value = editEmail.value
  } catch {
    showToast(t('edit_email_error'), 'bg-danger')
  } finally {
    isEditingEmail.value = false
  }
}

const currentPassword = ref('')

const handleEditPassword = async (): Promise<void> => {
  if (!currentPassword.value || !newPassword.value || !confirmPassword.value) return
  if (newPassword.value !== confirmPassword.value) {
    showToast(t('passwords_do_not_match'), 'bg-danger')
    return
  }
  isEditingPassword.value = true
  try {
    // Validar contraseña original con login
    await axios.post(`${baseURL}/auth/login`, {
      email: email.value,
      password: currentPassword.value
    })
    // Si es válida, actualizar contraseña
    const usersApi = createAxiosInstance('users')
    await usersApi.put(`/${personId.value}`, { password: newPassword.value })
    showToast(t('password_update_success'), 'bg-success')
    newPassword.value = ''
    confirmPassword.value = ''
    currentPassword.value = ''
  } catch (error: unknown) {
    if (isAxiosError(error) && error.response?.status === 401) {
      showToast(t('invalid_current_password'), 'bg-danger')
    } else {
      showToast(t('password_update_error'), 'bg-danger')
    }
  } finally {
    isEditingPassword.value = false
  }
}

const showInviteUserModal = ref(false)
const openInviteUserModal = (): void => { showInviteUserModal.value = true }
const closeInviteUserModal = (): void => { showInviteUserModal.value = false; inviteEmail.value = '' }

const newPassword = ref('')
const confirmPassword = ref('')
const isEditingPassword = ref(false)

const editFirstName = ref('')
const editLastName = ref('')
const editSecondLastName = ref('')
const editPersonalEmail = ref('')
const editPhone = ref('')
const isEditingPersonalInfo = ref(false)

</script>

<style lang="scss">
@use './themes/index-light.theme';
@use './themes/index-dark.theme';
</style>

<style scoped>
@import '~/src/shared/domain/styles/main.scss';
@import url('https://fonts.googleapis.com/css2?family=Bungee&display=swap');

.btn {
  border-radius: var(--border-radius);
}

.navbar {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  align-items: center;
  padding: 0.5rem 0.5rem;
  background: var(--bg-card);
  border-bottom: 1px solid #ddd;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  z-index: 3000;
  height: 10vh;
  box-sizing: border-box;
}

.offcanvas {
  margin-top: 10vh !important;
}

@media (min-width: 1200px) {
  .navbar {
    padding-left: 2vw;
    padding-right: 2vw;
  }
  .custom-offcanvas {
    min-width: 300px;
    width: 18vw;
  }
}
@media (max-width: 991.98px) {
  .navbar {
    height: auto;
    flex-direction: column;
    padding: 0.5rem 0.2rem;
  }
  .custom-offcanvas {
    width: 80vw;
    min-width: unset;
  }
}
@media (max-width: 575.98px) {
  .navbar {
    padding: 0.2rem 0.1rem;
  }
  .custom-offcanvas {
    width: 100vw !important;
    min-width: 100vw !important;
    max-width: 100vw !important;
    left: 0 !important;
    top: 0 !important;
    height: 100vh !important;
    max-height: 100vh !important;
    border-radius: 0 !important;
    border-right: none !important;
    box-shadow: none !important;
  }
  .offcanvas-body {
    padding: 1.5rem 1rem !important;
    height: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
  }
  .offcanvas-header {
    padding: 1.2rem 1rem 0.5rem 1rem !important;
  }
}

.ajustes-dropdown {
  margin-left: 1rem;
}

.user-dropdown {
  margin-right: 1rem;
}
.user-btn {
  width: 2.8rem;
  height: 2.8rem;
  background: #fc6c4c;
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
  border: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}
.user-initial {
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
}
.logo-link {
  text-decoration: none;
  display: flex;
  align-items: center;
}
.logo-img {
  width: 60px;
  height: 40px;
  object-fit: contain;
  margin-right: 0.5rem;
}
.logo-text {
  font-size: 1.6rem;
  font-weight: bold;
  color: #fc6c4c;
  letter-spacing: 2px;
  font-family: 'Bungee', cursive;
  text-decoration: none;
}
.menu-btn {
  background: #fc6c4c;
  color: #fff;
  border: none;
  border-radius: var(--border-radius);
  padding: 0.6rem 1.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(252, 108, 76, 0.15);
  transition:
    background 0.2s,
    transform 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.menu-btn:hover,
.menu-btn:focus {
  background: #ff7f50;
  color: #fff;
  transform: translateY(-2px) scale(1.04);
}
.custom-navbar {
  background: var(--bg-card) !important;
  border-bottom: 2px solid #fc6c4c;
  box-shadow: 0 2px 8px rgba(252, 108, 76, 0.05);
}
.nav-link {
  color: #ff5500;
  font-weight: 500;
  font-size: 1.1rem;
  border-radius: var(--border-radius);
  padding: 0.5rem 1rem;
  transition:
    background 0.2s,
    color 0.2s;
}
.nav-link.active,
.nav-link.router-link-exact-active {
  background: #fc6c4c;
  color: #fff !important;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(252, 108, 76, 0.1);
}
.nav-link:hover {
  background: #ffe5de;
  color: #fc6c4c;
}
.custom-offcanvas {
  background: var(--bg-card);
  color: var(--text-color);
  border-right: 2px solid var(--primary);
  min-width: 260px;
  box-shadow: 2px 0 16px rgba(252, 108, 76, 0.1);
  width: 20vw;
}
.custom-offcanvas .offcanvas-title {
  color: #fc6c4c;
  font-weight: bold;
  font-size: 1.3rem;
}
.custom-offcanvas .navbar-nav {
  margin-top: 1rem;
}
.custom-offcanvas .nav-link {
  font-size: 1.15rem;
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
}
.custom-offcanvas .nav-link.active {
  background: #fc6c4c;
  color: #fff !important;
}

/* Modal styles */
.modal {
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: var(--border-radius);
}

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}

.modal-dialog {
  z-index: 1050;
}

.progress {
  background-color: #e9ecef;
  border-radius: 0.25rem;
}

.progress-bar {
  transition: width 0.6s ease;
}

.user-email {
  color: #666;
  font-size: 0.9rem;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.form-select {
  border-radius: var(--border-radius);
  background: var(--bg-card);
  color: var(--text-color);
  border: 1px solid var(--border-color);
}

/* Modals adaptados a tema */
.modal {
  margin-top: 10vh;
}

.modal-content {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border: 1px solid var(--border-color);
}
.modal-header {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border-bottom: 1px solid var(--border-color);
}
.modal-body {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
}

.user-email {
  color: var(--text-color) !important;
}

.dropdown-menu {
  background: var(--bg-card) !important;
}

.profile-drop {
  color: var(--text-color) !important;
}

.bi-box {
  color: #fc6c4c !important;
}

li {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
}

</style>
