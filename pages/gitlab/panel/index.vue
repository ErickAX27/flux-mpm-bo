<template>
  <NuxtLayout>
    <div class="asana-panel-container d-flex">
      <!-- Panel izquierdo: Workspaces de Asana -->
      <div class="asana-panel-left p-4 flex-grow-1" style="max-width: 420px; min-width: 320px; border-right: 1px solid #eee;">
        <h4 class="mb-3">{{ t('asana_workspaces_panel_title') }}</h4>
        <div v-if="isLoadingAsanaWorkspaces" class="text-center my-4">
          <span class="spinner-border text-primary" />
        </div>
        <ul class="list-group mb-4">
          <li v-for="ws in asanaWorkspaces" :key="ws.gid" class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <span class="fw-bold">{{ ws.name }}</span>
              <span class="text-muted small ms-2">({{ ws.gid }})</span>
            </div>
            <div>
              <span v-if="isWorkspaceLinked(ws.gid)" class="badge bg-success me-2">{{ t('linked') }}</span>
              <span v-else class="badge bg-secondary me-2">{{ t('not_linked') }}</span>
              <button v-if="!isWorkspaceLinked(ws.gid)" class="btn btn-sm btn-primary me-1" :disabled="isLinkingWorkspaceGid === ws.gid" @click="linkWorkspace(ws)">
                <span v-if="isLinkingWorkspaceGid === ws.gid" class="spinner-border spinner-border-sm" />
                {{ t('link') }}
              </button>
              <button v-if="isWorkspaceLinked(ws.gid)" class="btn btn-sm btn-danger" :disabled="isDeletingWorkspaceGid === ws.gid" @click="deleteWorkspace(ws)">
                <span v-if="isDeletingWorkspaceGid === ws.gid" class="spinner-border spinner-border-sm" />
                {{ t('delete') }}
              </button>
            </div>
          </li>
        </ul>
      </div>
      <!-- Panel derecho: Proyectos -->
      <div class="asana-panel-right p-4 flex-grow-1">
        <h4 class="mb-3">{{ t('asana_projects_panel_title') }}</h4>
        <div v-if="isLoadingProjects" class="text-center my-4">
          <span class="spinner-border text-primary" />
        </div>
        <ul class="list-group">
          <li v-for="project in projects" :key="project.id" class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <span class="fw-bold">{{ project.name }}</span>
              <span class="text-muted small ms-2">({{ project.id }})</span>
            </div>
            <div class="d-flex align-items-center gap-2">
              <i :class="project.asanaGid ? 'bi bi-link-45deg text-success' : 'bi bi-link-45deg text-secondary'" title="Asana Link" />
              <i :class="project.webhookActive ? 'bi bi-broadcast text-success' : 'bi bi-broadcast text-secondary'" title="Webhook" />
              <i :class="project.autoLinking ? 'bi bi-lightning-charge text-success' : 'bi bi-lightning-charge text-secondary'" title="Auto-linking" />
            </div>
          </li>
        </ul>
      </div>
    </div>
  </NuxtLayout> 
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ReadWorkspaceController } from '@/src/features/workspaces/infrastructure/controllers/read-workspace.controller'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

const { t } = useI18n()
const workspaceController = new ReadWorkspaceController()
const asanaApi = createAxiosInstance('asana')

const asanaWorkspaces = ref<{ gid: string; name: string; resourceType: string }[]>([])
type LinkedWorkspace = { id: number; name: string; workspaceGid: string }
const linkedWorkspaces = ref<LinkedWorkspace[]>([])
const isLoadingAsanaWorkspaces = ref(false)
const isLinkingWorkspaceGid = ref('')
const isDeletingWorkspaceGid = ref('')

type Project = {
  id: number;
  name: string;
  asanaGid?: string;
  webhookActive?: boolean;
  autoLinking?: boolean;
}
const projects = ref<Project[]>([])
const isLoadingProjects = ref(false)

function isWorkspaceLinked(gid: string): boolean {
  return linkedWorkspaces.value.some(ws => String(ws.workspaceGid) === String(gid))
}

async function fetchAsanaWorkspaces(): Promise<void> {
  isLoadingAsanaWorkspaces.value = true
  try {
    const res = await asanaApi.get('/workspaces')
    asanaWorkspaces.value = res.data.workspaces
    await fetchLinkedWorkspaces()
  } catch {
    asanaWorkspaces.value = []
  } finally {
    isLoadingAsanaWorkspaces.value = false
  }
}

async function fetchLinkedWorkspaces(): Promise<void> {
  try {
    const res = await workspaceController.getWorkspaces() as Array<LinkedWorkspace | { id: number; name: string; description?: string }>
    linkedWorkspaces.value = res.filter((ws): ws is LinkedWorkspace => 'workspaceGid' in ws && typeof ws.workspaceGid === 'string')
  } catch {
    linkedWorkspaces.value = []
  }
}

async function linkWorkspace(ws: { gid: string; name: string }): Promise<void> {
  isLinkingWorkspaceGid.value = ws.gid
  try {
    await workspaceController.createWorkspace(ws.name, ws.gid)
    await fetchLinkedWorkspaces()
  } finally {
    isLinkingWorkspaceGid.value = ''
  }
}

async function deleteWorkspace(ws: { gid: string }): Promise<void> {
  isDeletingWorkspaceGid.value = ws.gid
  try {
    const found = linkedWorkspaces.value.find(w => String(w.workspaceGid) === String(ws.gid))
    if (found) {
      await workspaceController.deleteWorkspace(found.id)
      await fetchLinkedWorkspaces()
    }
  } finally {
    isDeletingWorkspaceGid.value = ''
  }
}

async function fetchProjects(): Promise<void> {
  isLoadingProjects.value = true
  try {
    // Aquí deberías usar el controlador de proyectos real
    // Simulación:
    const projectsApi = createAxiosInstance('projects')
    const res = await projectsApi.get('/')
    projects.value = res.data.projects || []
  } catch {
    projects.value = []
  } finally {
    isLoadingProjects.value = false
  }
}

onMounted(() => {
  fetchAsanaWorkspaces()
  fetchProjects()
})
</script>

<style scoped>
.asana-panel-container {
  min-height: 80vh;
  width: 100%;
  background: var(--bg-card);
}
.asana-panel-left {
  border-right: 1px solid #eee;
  background: var(--bg-card);
}
.asana-panel-right {
  background: var(--bg-card);
}
</style>
