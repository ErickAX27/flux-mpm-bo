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
        <li class="nav-item">
          <NuxtLink
            class="nav-link"
            :class="{ active: route.path === '/asana' }"
            to="/asana"
          >
            <svg
              width="2.8vh"
              height="2.8vh"
              viewBox="0 0 24 24"
              fill="currentColor"
              style="margin-right: 0.5rem; vertical-align: text-bottom;"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Asana</title>
              <path :d="siAsana.path" />
            </svg>
            {{ t('asana') }}
          </NuxtLink>
        </li>
        <li class="nav-item">
          <NuxtLink
            class="nav-link"
            :class="{ active: route.path === '/gitlab' }"
            to="/gitlab"
          >
            <i class="bi bi-gitlab" /> {{ t('gitlab') }}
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
          <img 
            v-if="userPhoto" 
            :src="userPhoto" 
            :alt="email"
            class="user-photo"
            @error="userPhoto = undefined"
          >
          <span v-else class="user-initial">{{ userInitial }}</span>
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
          <li><hr class="dropdown-divider"></li>
          <li class="px-3 py-2">
            <ColorPicker @color-change="handleColorChange" />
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
        
        <!-- Iconos de vinculación -->
        <div class="connection-status ms-2">
          <!-- GitLab Status -->
          <div 
            v-if="showGitLabStatus" 
            class="status-icon gitlab-status"
            :class="{ 
              'blink-green': gitLabConnected, 
              'blink-red': !gitLabConnected,
              'permanent-red': !gitLabConnected && gitLabStatusShown
            }"
            :title="gitLabConnected ? (t('gitlab_connected')) : (t('gitlab_not_connected'))"
          >
            <i class="bi bi-gitlab" />
          </div>
          
          <!-- Asana Status -->
          <div 
            v-if="showAsanaStatus" 
            class="status-icon asana-status"
            :class="{ 
              'blink-green': asanaConnected, 
              'blink-red': !asanaConnected,
              'permanent-red': !asanaConnected && asanaStatusShown
            }"
            :title="asanaConnected ? (t('asana_connected')) : (t('asana_not_connected'))"
          >
            <svg
              width="2.8vh"
              height="2.8vh"
              viewBox="0 0 24 24"
              fill="currentColor"
              style="margin-right: 0.5rem; vertical-align: text-bottom;"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Asana</title>
              <path :d="siAsana.path" />
            </svg>
          </div>
        </div>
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
            <img 
              v-if="userPhoto" 
              :src="userPhoto" 
              :alt="email"
              class="user-photo"
              @error="userPhoto = undefined"
            >
            <span v-else class="user-initial">{{ userInitial }}</span>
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
            <li><hr class="dropdown-divider"></li>
            <li class="px-3 py-2">
              <ColorPicker @color-change="handleColorChange" />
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
              <div class="mb-3">
                <label class="form-label">{{ t('profile_photo') || 'Foto de perfil' }}</label>
                <div class="d-flex align-items-center gap-3">
                  <img 
                    v-if="userPhoto" 
                    :src="userPhoto" 
                    :alt="email"
                    class="profile-photo-preview"
                    @error="userPhoto = undefined"
                  >
                  <span v-else class="profile-photo-placeholder">{{ userInitial }}</span>
                  <div class="flex-grow-1">
                    <input 
                      ref="userPhotoInput"
                      type="file"
                      class="form-control"
                      accept="image/*"
                      @change="handleUserPhotoChange"
                    >
                  </div>
                </div>
                <button 
                  v-if="userPhotoFile"
                  type="button" 
                  class="btn btn-primary btn-sm mt-2"
                  :disabled="isUploadingUserPhoto"
                  @click="uploadUserPhoto"
                >
                  <span v-if="isUploadingUserPhoto" class="spinner-border spinner-border-sm me-2" role="status" />
                  {{ isUploadingUserPhoto ? t('uploading') : t('upload_photo') }}
                </button>
              </div>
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
  <!-- Modal de confirmación de logout con timer activo -->
  <div
    class="modal fade"
    :class="{ show: showLogoutConfirmModal }"
    tabindex="-1"
    :style="{ display: showLogoutConfirmModal ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header bg-warning text-dark">
          <h5 class="modal-title">{{ t('timer_active_logout_title') || 'Timer Activo' }}</h5>
          <button type="button" class="btn-close" aria-label="Close" @click="showLogoutConfirmModal = false" />
        </div>
        <div class="modal-body">
          <p>{{ t('timer_active_logout_confirm') || 'You have an active timer running. Do you want to pause and save it before logging out?' }}</p>
          <p class="text-muted small">{{ t('timer_paused_auto_save') || 'Note: Any paused timers will be automatically saved.' }}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="showLogoutConfirmModal = false">
            {{ t('cancel') }}
          </button>
          <button class="btn btn-warning" @click="confirmLogoutWithTimer">
            {{ t('pause_and_logout') || 'Pause and Logout' }}
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-if="showProfileModal || showInviteUserModal || showLogoutConfirmModal" class="modal-backdrop fade show" />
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
import ColorPicker from '@/components/color-picker/color-picker.vue'
import { initTheme, toggleTheme, getCurrentTheme } from '@/src/shared/domain/styles/theme-switcher'
import { pauseAndSaveAndResetTimerIfActive, saveAndResetTimerIfExists } from '@/composables/use-task-timer'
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
import { siAsana } from 'simple-icons/icons'
const config = useRuntimeConfig()
const baseURL = config.public.NUXT_BASE_API_URL

defineOptions({})

const { t } = useI18n()
const meController = new MeController()
const logoutController = new LogoutController()
const email = ref('')
const userPhoto = ref<string | undefined>(undefined)
const route = useRoute()
const showProfileModal = ref(false)
const personId = ref<number>(0)
const isMenuOpen = ref(false)

// Variables para estado de conexiones
const gitLabConnected = ref(false)
const asanaConnected = ref(false)
const showGitLabStatus = ref(false)
const showAsanaStatus = ref(false)
const gitLabStatusShown = ref(false)
const asanaStatusShown = ref(false)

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
      userPhoto.value = user.photo as string | undefined
      personId.value = Number(user.personId) || 0
      
      // Verificar conexiones
      checkConnections(user as { gitlabUserId?: string | number | undefined; userGid?: string | undefined })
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
    showLogoutConfirmModal.value = true
    return
  }
  
  // Verificar si hay un timer pausado y guardarlo automáticamente
  const timerExists = await saveAndResetTimerIfExists()
  if (timerExists) {
    // No mostrar modal, solo guardar y continuar con logout
    // Timer pausado guardado automáticamente antes del logout
  }
  
  await performLogout()
}

const performLogout = async (): Promise<void> => {
  try {
    await logoutController.logout()
    navigateTo('/login')
  } catch (error) {
    console.error('Error during logout:', error)
    // Manejar error silenciosamente
  }
}

const confirmLogoutWithTimer = async (): Promise<void> => {
  showLogoutConfirmModal.value = false
  
  // Verificar si hay un timer pausado y guardarlo automáticamente
  const timerExists = await saveAndResetTimerIfExists()
  if (timerExists) {
    // Timer pausado guardado automáticamente antes del logout
  }
  
  await performLogout()
}

const handleUserPhotoChange = (event: Event): void => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    userPhotoFile.value = target.files[0]
  }
}

const uploadUserPhoto = async (): Promise<void> => {
  if (!userPhotoFile.value || !personId.value) return
  
  isUploadingUserPhoto.value = true
  try {
    const formData = new FormData()
    formData.append('photo', userPhotoFile.value)
    formData.append('userId', personId.value.toString())
    
    const usersApi = createAxiosInstance('users')
    const response = await usersApi.post('/photo', formData, {
      headers: {
        contentType: 'multipart/form-data'
      }
    })
    
    // Actualizar la foto del usuario
    if (response.data.photo) {
      userPhoto.value = response.data.photo
    }
    
    showToast(t('photo_upload_success') || 'Foto subida exitosamente', 'bg-success')
    userPhotoFile.value = null
    if (userPhotoInput.value) {
      userPhotoInput.value.value = ''
    }
  } catch {
    showToast(t('photo_upload_error') || 'Error al subir la foto', 'bg-danger')
  } finally {
    isUploadingUserPhoto.value = false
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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const handleColorChange = (color: string): void => {
  // El color ya se aplica automáticamente en el componente ColorPicker
  // Aquí podríamos agregar lógica adicional si es necesario
}

const fetchWorkspaces = async (): Promise<void> => {
  isLoadingWorkspaces.value = true
  try {
    const response = await workspaceController.getWorkspaces(personId.value)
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
const showLogoutConfirmModal = ref(false)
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
const userPhotoFile = ref<File | null>(null)
const isUploadingUserPhoto = ref(false)
const userPhotoInput = ref<HTMLInputElement | null>(null)

// Función para verificar conexiones
const checkConnections = (user: { gitlabUserId?: string | number; userGid?: string }): void => {
  // Verificar GitLab
  if (user.gitlabUserId && user.gitlabUserId !== undefined) {
    gitLabConnected.value = true
    showGitLabStatus.value = true
    startGitLabAnimation()
  } else {
    gitLabConnected.value = false
    showGitLabStatus.value = true
    gitLabStatusShown.value = true
  }
  
  // Verificar Asana
  if (user.userGid && user.userGid !== undefined) {
    asanaConnected.value = true
    showAsanaStatus.value = true
    startAsanaAnimation()
  } else {
    asanaConnected.value = false
    showAsanaStatus.value = true
    asanaStatusShown.value = true
  }
}

// Función para animación de GitLab
const startGitLabAnimation = (): void => {
  if (gitLabConnected.value) {
    // Parpadear 3 veces en verde y desaparecer
    setTimeout(() => {
      showGitLabStatus.value = false
    }, 3000) // 3 segundos (3 parpadeos de 1 segundo cada uno)
  }
}

// Función para animación de Asana
const startAsanaAnimation = (): void => {
  if (asanaConnected.value) {
    // Parpadear 3 veces en verde y desaparecer
    setTimeout(() => {
      showAsanaStatus.value = false
    }, 3000) // 3 segundos (3 parpadeos de 1 segundo cada uno)
  }
}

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
  background: var(--primary);
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
  border: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  padding: 0;
}
.user-initial {
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
}

.user-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
}

.profile-photo-preview {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #e0e0e0;
}

.profile-photo-placeholder {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary);
  color: #fff;
  font-weight: bold;
  font-size: 1.5rem;
  border-radius: 50%;
  border: 2px solid #e0e0e0;
}

/* Estilos para iconos de estado de conexión */
.connection-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.8vh;
  height: 2.8vh;
  border-radius: 50%;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.gitlab-status {
  color: #fc6d26;
}

.asana-status {
  color: #f06a6a;
}

/* Animaciones de parpadeo */
@keyframes blink-green {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(1.1); }
}

@keyframes blink-red {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(1.1); }
}

.blink-green {
  animation: blink-green 1s ease-in-out 3;
  color: #28a745 !important;
}

.blink-red {
  animation: blink-red 1s ease-in-out 3;
  color: #dc3545 !important;
}

.permanent-red {
  color: #dc3545 !important;
  opacity: 0.8;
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
  color: var(--primary);
  letter-spacing: 2px;
  font-family: 'Bungee', cursive;
  text-decoration: none;
}
.menu-btn {
  background: var(--primary);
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
  background: var(--primary);
  color: #fff;
  transform: translateY(-2px) scale(1.04);
}
.custom-navbar {
  background: var(--bg-card) !important;
  border-bottom: 2px solid var(--primary);
  box-shadow: 0 2px 8px rgba(252, 108, 76, 0.05);
}
.nav-link {
  color: var(--primary);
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
  background: var(--primary);
  color: #fff !important;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(252, 108, 76, 0.1);
}
.nav-link:hover {
  background: var(--primary);
  color: #fff !important;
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
  color: var(--primary);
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
  background: var(--primary);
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
  border: 1px solid #e0e0e0;
}

/* Modals adaptados a tema */
.modal {
  margin-top: 10vh;
}

.modal-content {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border: 1px solid #e0e0e0;
}
.modal-header {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border-bottom: 1px solid #e0e0e0;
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
  color: var(--primary) !important;
}

li {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
}

/* SVG Icons in nav links */
.nav-link svg {
  transition: all 0.1s ease;
}

.nav-link:hover svg {
  transform: scale(1.1);
}

.nav-link.active svg {
  color: inherit;
}

</style>
