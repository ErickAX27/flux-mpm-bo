<template>
  <div class="dashboard-wrapper">
    <NuxtLayout>
      <Navbar />
      <div class="container-fluid asana-main-container">
        <!-- Loading inicial -->
        <div v-if="isInitialLoading" class="text-center my-5">
          <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;" role="status">
            <span class="visually-hidden">{{ t('loading') }}</span>
          </div>
          <p class="mt-3 text-muted">{{ t('loading_asana_data') }}</p>
        </div>

        <!-- Error state -->
        <div v-else-if="hasError" class="text-center my-5">
          <div class="alert alert-warning" role="alert">
            <i class="bi bi-exclamation-triangle me-2" />
            <strong>{{ t('error_loading_data') }}</strong>
            <p class="mb-0 mt-2">{{ t('please_try_again') }}</p>
            <button class="btn btn-primary mt-3" @click="retryLoad">
              <i class="bi bi-arrow-clockwise me-2" />
              {{ t('retry') }}
            </button>
          </div>
        </div>

        <!-- Contenido principal -->
        <div v-else>
          <!-- Tarjeta superior para vincular con Asana -->
          <div class="asana-header-card mb-4">
            <h1 class="mb-0 fw-bold" style="font-size: 2rem;">{{ t('asana_conntrol_panel') }}</h1>
            <button
              class="btn btn-primary"
              style="min-width: 200px; font-size: 1.1rem; font-weight: 600;"
              :disabled="isLinking"
              @click="vincularAsana"
            >
              <span v-if="isLinking" class="spinner-border spinner-border-sm me-2" role="status" />
              {{ isLinking ? t('loading') : t('link_asana_account') }}
            </button>
          </div>
        
          <div class="asana-panel-container">
            <!-- Panel izquierdo: Workspaces de Asana -->
            <div class="asana-panel-left asana-card">
              <h4 class="mb-3">{{ t('asana_workspaces_panel_title') }}</h4>
              <div v-if="isLoadingAsanaWorkspaces" class="text-center my-4">
                <span class="spinner-border text-primary" />
                <p class="mt-2 text-muted">{{ t('loading_workspaces') }}</p>
              </div>
              <div v-else-if="asanaWorkspaces.length === 0" class="text-center my-4">
                <i class="bi bi-inbox text-muted" style="font-size: 2rem;" />
                <p class="mt-2 text-muted">{{ t('no_workspaces_found') }}</p>
              </div>
              <ul v-else class="list-group mb-4">
                <li v-for="ws in asanaWorkspaces" :key="ws.gid" class="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <span class="fw-bold">{{ ws.name }}</span>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <span
                      v-if="isWorkspaceLinked(ws.gid)"
                      class="badge bg-success px-3 py-2 d-inline-flex align-items-center gap-2 shadow-sm"
                      style="font-size:1.05em; border-radius:1.5em; letter-spacing:0.5px;"
                    >
                      <i class="bi bi-check-circle-fill me-1" /> {{ t('linked') }}
                    </span>
                    <span
                      v-else
                      class="badge bg-secondary px-3 py-2 d-inline-flex align-items-center gap-2 shadow-sm"
                      style="font-size:1.05em; border-radius:1.5em; letter-spacing:0.5px;"
                    >
                      <i class="bi bi-x-circle me-1" /> {{ t('not_linked') }}
                    </span>
                    <button v-if="!isWorkspaceLinked(ws.gid)" class="btn btn-sm btn-primary ms-2" :disabled="isLinkingWorkspaceGid === ws.gid" @click="linkWorkspace(ws)">
                      <span v-if="isLinkingWorkspaceGid === ws.gid" class="spinner-border spinner-border-sm" />
                      {{ t('link') }}
                    </button>
                    <button v-if="isWorkspaceLinked(ws.gid)" class="btn btn-sm btn-danger ms-2" :disabled="isDeletingWorkspaceGid === ws.gid" @click="deleteWorkspace(ws)">
                      <span v-if="isDeletingWorkspaceGid === ws.gid" class="spinner-border spinner-border-sm" />
                      {{ t('delete') }}
                    </button>
                  </div>
                </li>
              </ul>
            </div>
          
            <!-- Panel derecho: Proyectos -->
            <div class="asana-panel-right asana-card">
              <h4 class="mb-3">{{ t('asana_projects_panel_title') }}</h4>
              <div v-if="isLoadingProjects" class="text-center my-4">
                <span class="spinner-border text-primary" />
                <p class="mt-2 text-muted">{{ t('loading_projects') }}</p>
              </div>
              <div v-else-if="projects.length === 0" class="text-center my-4">
                <i class="bi bi-folder text-muted" style="font-size: 2rem;" />
                <p class="mt-2 text-muted">{{ t('no_projects_found') }}</p>
              </div>
              <ul v-else class="list-group">
                <li v-for="project in projects" :key="project.id" class="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <span class="fw-bold">{{ project.name }}</span>
                  </div>
                  <div class="d-flex align-items-center gap-3">
                    <span class="d-flex align-items-center gap-1">
                      <i :class="project.projectGid ? 'bi bi-link-45deg text-success' : 'bi bi-link-45deg text-secondary'" />
                      <span :class="project.projectGid ? 'text-success fw-semibold' : 'text-secondary'">
                        {{ project.projectGid ? t('linked') : t('not_linked') }}
                      </span>
                    </span>
                    <span class="d-flex align-items-center gap-1">
                      <i :class="project.webhookOn === 1 ? 'bi bi-broadcast text-success' : 'bi bi-broadcast text-secondary'" />
                      <span :class="project.webhookOn === 1 ? 'text-success fw-semibold' : 'text-secondary'">
                        {{ project.webhookOn === 1 ? t('webhook_on') : t('webhook_off') }}
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { AsanaPageController } from './asana-page.controller'
import type { ProjectEntity } from '@/src/features/projects/domain/entities/project.entity'
import { useRuntimeConfig } from '#app'

// Configuración de la página
definePageMeta({
  middleware: 'auth',
  layout: 'default'
})

const isLinking = ref(false)
const isInitialLoading = ref(true)
const hasError = ref(false)

const vincularAsana = async (): Promise<void> => {
  const config = useRuntimeConfig()
  const baseURL = config.public.NUXT_BASE_API_URL
  // Obtener el usuario igual que en el dashboard
  let userId = ''
  const userData = localStorage.getItem('user')
  if (userData) {
    try {
      const userObj = JSON.parse(userData)
      userId = userObj?.id ? String(userObj.id) : ''
    } catch {
      userId = ''
    }
  }
  if (userId) {
    isLinking.value = true
    setTimeout(() => {
      window.location.href = `${baseURL}/asana/auth/${userId}`
    }, 300)
  } else {
    // Usar Bootstrap toast en lugar de alert
    console.error('No se encontró el ID del usuario.')
    // Aquí podrías mostrar un toast de Bootstrap
  }
}

const { t } = useI18n()
const controller = new AsanaPageController()

const asanaWorkspaces = ref<{ gid: string; name: string; resourceType: string }[]>([])
const linkedWorkspaces = ref<{ id: number; name: string; workspaceGid: string; description?: string }[]>([])
const isLoadingAsanaWorkspaces = ref(false)
const isLinkingWorkspaceGid = ref('')
const isDeletingWorkspaceGid = ref('')

const projects = ref<ProjectEntity[]>([])
const isLoadingProjects = ref(false)

// Función para obtener el userId del localStorage
function getUserId(): number {
  const userData = localStorage.getItem('user')
  if (userData) {
    try {
      const userObj = JSON.parse(userData)
      return userObj?.id ? Number(userObj.id) : 0
    } catch {
      return 0
    }
  }
  return 0
}

function isWorkspaceLinked(gid: string): boolean {
  return linkedWorkspaces.value.some(ws => String(ws.workspaceGid) === String(gid))
}

async function fetchAsanaWorkspaces(): Promise<void> {
  isLoadingAsanaWorkspaces.value = true
  try {
    asanaWorkspaces.value = await controller.getAsanaWorkspaces()
    linkedWorkspaces.value = await controller.getLinkedWorkspaces(getUserId())
  } catch (error) {
    console.error('Error fetching Asana workspaces:', error)
    asanaWorkspaces.value = []
    linkedWorkspaces.value = []
    hasError.value = true
  } finally {
    isLoadingAsanaWorkspaces.value = false
  }
}

async function linkWorkspace(ws: { gid: string; name: string }): Promise<void> {
  isLinkingWorkspaceGid.value = ws.gid
  try {
    await controller.createWorkspace(ws.name, ws.gid)
    linkedWorkspaces.value = await controller.getLinkedWorkspaces(getUserId())
  } catch (error) {
    console.error('Error linking workspace:', error)
    // Aquí podrías mostrar un toast de error
  } finally {
    isLinkingWorkspaceGid.value = ''
  }
}

async function deleteWorkspace(ws: { gid: string }): Promise<void> {
  isDeletingWorkspaceGid.value = ws.gid
  try {
    const found = linkedWorkspaces.value.find(w => String(w.workspaceGid) === String(ws.gid))
    if (found) {
      await controller.deleteWorkspace(found.id)
      linkedWorkspaces.value = await controller.getLinkedWorkspaces(getUserId())
    }
  } catch (error) {
    console.error('Error deleting workspace:', error)
    // Aquí podrías mostrar un toast de error
  } finally {
    isDeletingWorkspaceGid.value = ''
  }
}

async function fetchProjects(): Promise<void> {
  isLoadingProjects.value = true
  try {
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    projects.value = await controller.getProjects(workspaceIdNumber)
  } catch (error) {
    console.error('Error fetching projects:', error)
    projects.value = []
    hasError.value = true
  } finally {
    isLoadingProjects.value = false
  }
}

async function initializePage(): Promise<void> {
  isInitialLoading.value = true
  hasError.value = false
  
  try {
    // Cargar datos en paralelo
    await Promise.all([
      fetchAsanaWorkspaces(),
      fetchProjects()
    ])
  } catch (error) {
    console.error('Error initializing page:', error)
    hasError.value = true
  } finally {
    isInitialLoading.value = false
  }
}

async function retryLoad(): Promise<void> {
  await initializePage()
}

onMounted(async () => {
  // Esperar a que el DOM esté listo
  await nextTick()
  
  // Agregar un pequeño delay para evitar problemas de hidratación
  setTimeout(() => {
    initializePage()
  }, 100)
})

onBeforeUnmount(() => {
  // Limpiar cualquier timeout pendiente
  isInitialLoading.value = false
})
</script>

<style lang="scss" scoped>
@import './asana-page.style.scss';
</style>
