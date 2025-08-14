<template>
  <div class="dashboard-wrapper">
    <NuxtLayout>
      <Navbar />
      <div class="container-fluid gitlab-main-container">
        <!-- Tarjeta superior para vincular con GitLab -->
        <div class="gitlab-header-card mb-4">
          <h1 class="mb-0 fw-bold" style="font-size: 2rem;">{{ t('gitlab_control_panel') }}</h1>
          <button
            class="btn btn-primary"
            style="min-width: 200px; font-size: 1.1rem; font-weight: 600;"
            :disabled="isLinking"
            @click="vincularGitLab"
          >
            <span v-if="isLinking" class="spinner-border spinner-border-sm me-2" role="status" />
            {{ isLinking ? t('loading') : t('link_gitlab_account') }}
          </button>
        </div>

        <!-- Barra de progreso para creación de grupos -->
        <div v-if="showProgress" class="progress-container mb-4">
          <div class="progress" style="height: 25px;">
            <div 
              class="progress-bar" 
              :style="{ width: `${progressPercentage}%` }"
              role="progressbar"
            >
              {{ progressCurrent }}/{{ progressTotal }} {{ t('groups_created') }}
            </div>
          </div>
        </div>

        <div class="gitlab-panel-container">
          <!-- Panel izquierdo: Grupos de GitLab (80%) -->
          <div class="gitlab-panel-left gitlab-card">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 gap-2">
              <h4 class="mb-0">{{ t('gitlab_groups_panel_title') }}</h4>
              <div class="d-flex gap-2">
                <!-- Selector de vista -->
                <div class="btn-group btn-group-sm" role="group">
                  <button 
                    type="button" 
                    class="btn"
                    :class="viewMode === 'tree' ? 'btn-primary' : 'btn-outline-primary'"
                    @click="viewMode = 'tree'"
                  >
                    <i class="bi bi-list-ul me-1" />
                    <span class="d-none d-sm-inline">{{ t('tree_view') }}</span>
                    <span class="d-sm-none">{{ t('tree') }}</span>
                  </button>
                  <button 
                    type="button" 
                    class="btn"
                    :class="viewMode === 'diagram' ? 'btn-primary' : 'btn-outline-primary'"
                    @click="viewMode = 'diagram'"
                  >
                    <i class="bi bi-diagram-3 me-1" />
                    <span class="d-none d-sm-inline">{{ t('diagram_view') }}</span>
                    <span class="d-sm-none">{{ t('diagram') }}</span>
                  </button>
                </div>
              </div>
            </div>
          
            <div v-if="isLoadingGroups" class="text-center my-4">
              <span class="spinner-border text-primary" />
            </div>
          
            <div v-else>
              <!-- Vista de árbol -->
              <div v-if="viewMode === 'tree'" class="groups-tree">
                <GitlabGroupTree 
                  :groups="organizedGroups"
                  @add-subgroup="addSubgroup"
                  @delete-group="deleteGroup"
                />
              </div>
            
              <!-- Vista de diagrama -->
              <div v-else-if="viewMode === 'diagram'" class="groups-diagram">
                <GitlabGroupDiagram 
                  :groups="organizedGroups"
                  @add-subgroup="addSubgroup"
                  @delete-group="deleteGroup"
                  @group-created="handleGroupCreated"
                  @group-updated="handleGroupUpdated"
                />
              </div>
            
              <!-- Nota: Los grupos raíz solo se pueden crear desde GitLab -->
              <div class="mt-3 text-center">
                <small class="text-muted">
                  <i class="bi bi-info-circle me-1" />
                  {{ t('root_groups_only_from_gitlab') }}
                </small>
              </div>
            </div>
          </div>

          <!-- Panel derecho: Grupos remotos (20%) -->
          <div class="gitlab-panel-right gitlab-card">
            <h4 class="mb-3">{{ t('remote_gitlab_groups') }}</h4>
          
            <!-- Barra de progreso para obtención de grupos remotos -->
            <div v-if="isLoadingRemoteGroups" class="progress-container mb-3">
              <div class="progress" style="height: 20px;">
                <div 
                  class="progress-bar progress-bar-striped progress-bar-animated" 
                  style="width: 100%"
                  role="progressbar"
                >
                  {{ t('loading_remote_groups') }}
                </div>
              </div>
            </div>
          
            <div v-else-if="remoteGroups.length === 0" class="text-center my-4">
              <p class="text-muted">{{ t('no_remote_groups') }}</p>
            </div>
            <div v-else class="remote-groups-list">
              <div v-for="group in remoteGroups" :key="group.id" class="remote-group-item">
                <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
                  <div class="flex-grow-1">
                    <div class="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-1">
                      <span class="fw-bold">{{ group.name }}</span>
                      <span class="text-muted small">({{ group.path }})</span>
                    </div>
                    <div v-if="group.subgroups && group.subgroups.length > 0" class="small text-muted mt-1">
                      {{ group.subgroups.length }} {{ t('subgroups') }}
                    </div>
                  </div>
                  <button 
                    class="btn btn-sm btn-outline-primary flex-shrink-0"
                    :disabled="isImportingGroup === group.id"
                    @click="importRemoteGroup(group)"
                  >
                    <span v-if="isImportingGroup === group.id" class="spinner-border spinner-border-sm me-1" />
                    <span class="d-none d-sm-inline">{{ t('import') }}</span>
                    <span class="d-sm-none">{{ t('import_short') }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal para agregar grupo -->
      <div v-if="showAddGroupModal" class="modal fade show d-block" style="background-color: rgba(0,0,0,0.5);">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ t('add_new_group') }}</h5>
              <button type="button" class="btn-close" @click="showAddGroupModal = false" />
            </div>
            <div class="modal-body">
              <form @submit.prevent="createGroup">
                <div class="mb-3">
                  <label class="form-label">{{ t('group_name') }}</label>
                  <input 
                    v-model="newGroup.name" 
                    type="text" 
                    class="form-control" 
                    required
                  >
                </div>
                <div class="mb-3">
                  <label class="form-label">{{ t('description') }}</label>
                  <textarea 
                    v-model="newGroup.description" 
                    class="form-control" 
                    rows="3"
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label">{{ t('visibility') }}</label>
                  <select v-model="newGroup.visibility" class="form-select" required>
                    <option value="private">{{ t('private') }}</option>
                    <option value="public">{{ t('public') }}</option>
                  </select>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="showAddGroupModal = false">
                {{ t('cancel') }}
              </button>
              <button 
                type="button" 
                class="btn btn-primary" 
                :disabled="isCreatingGroup"
                @click="createGroup"
              >
                <span v-if="isCreatingGroup" class="spinner-border spinner-border-sm me-2" />
                {{ t('create_group') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Toast container para notificaciones -->
      <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1055;">
        <div 
          v-for="toast in toasts" 
          :key="toast.id"
          class="toast show"
          :class="toast.type"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div class="toast-header">
            <i :class="getToastIcon(toast.type)" class="me-2" />
            <strong class="me-auto">{{ toast.title }}</strong>
            <button type="button" class="btn-close" @click="removeToast(toast.id)" />
          </div>
          <div class="toast-body">
            {{ toast.message }}
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import GitlabGroupTree from '@/components/gitlab-group-tree.vue'
import GitlabGroupDiagram from '@/components/gitlab-group-diagram.vue'
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { GitLabPageController, type GitLabGroup, type GitLabRemoteGroup } from './gitlab-page.controller'
import { useRuntimeConfig } from '#app'

const isLinking = ref(false)
const { t } = useI18n()
const controller = new GitLabPageController()

// Estados para grupos
const groups = ref<GitLabGroup[]>([])
const isLoadingGroups = ref(false)
const isCreatingGroup = ref(false)
const showAddGroupModal = ref(false)
const viewMode = ref<'tree' | 'diagram'>('diagram') // Nuevo estado para cambiar vista

// Estados para grupos remotos
const remoteGroups = ref<GitLabRemoteGroup[]>([])
const isLoadingRemoteGroups = ref(false)
const isImportingGroup = ref<number | null>(null)

// Estados para progreso
const showProgress = ref(false)
const progressCurrent = ref(0)
const progressTotal = ref(0)
const progressPercentage = computed(() => (progressCurrent.value / progressTotal.value) * 100)

// Formulario para nuevo grupo
const newGroup = ref({
  name: '',
  description: '',
  visibility: 'private',
  parentGroupId: null as number | null
})

// Sistema de toasts
interface Toast {
  id: number
  type: 'bg-success' | 'bg-danger' | 'bg-warning' | 'bg-info'
  title: string
  message: string
}

const toasts = ref<Toast[]>([])
let toastIdCounter = 0

const showToast = (type: Toast['type'], title: string, message: string): void => {
  const toast: Toast = {
    id: ++toastIdCounter,
    type,
    title,
    message
  }
  toasts.value.push(toast)
  
  // Auto-remover toast después de 5 segundos
  setTimeout(() => {
    removeToast(toast.id)
  }, 5000)
}

const removeToast = (id: number): void => {
  const index = toasts.value.findIndex(t => t.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

const getToastIcon = (type: Toast['type']): string => {
  if (type === 'bg-success') return 'bi bi-check-circle'
  if (type === 'bg-danger') return 'bi bi-exclamation-triangle'
  if (type === 'bg-warning') return 'bi bi-exclamation-circle'
  if (type === 'bg-info') return 'bi bi-info-circle'
  return 'bi bi-info-circle'
}

// Obtener workspaceId del localStorage
const getWorkspaceId = (): number => {
  const workspaceId = localStorage.getItem('selectedWorkspaceId')
  return workspaceId ? parseInt(workspaceId, 10) : 1
}

// Los grupos ya vienen organizados desde el componente GitlabGroupTree
const organizedGroups = computed(() => groups.value)

const addSubgroup = (parentGroup: GitLabGroup): void => {
  newGroup.value.parentGroupId = parentGroup.id
  showAddGroupModal.value = true
}

const vincularGitLab = async (): Promise<void> => {
  const config = useRuntimeConfig()
  const baseURL = config.public.NUXT_BASE_API_URL
  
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
      window.location.href = `${baseURL}/gitlab/auth/${userId}`
    }, 300)
  } else {
    alert('No se encontró el ID del usuario.')
  }
}

const fetchGroups = async (): Promise<void> => {
  isLoadingGroups.value = true
  try {
    const workspaceId = getWorkspaceId()
    
    groups.value = await controller.getGitLabGroups(workspaceId)
    
  } catch (error) {
    console.error('Error fetching groups:', error)
    groups.value = []
  } finally {
    isLoadingGroups.value = false
  }
}

const fetchRemoteGroups = async (): Promise<void> => {
  isLoadingRemoteGroups.value = true
  try {
    const userData = localStorage.getItem('user')
    if (userData) {
      const userObj = JSON.parse(userData)
      const userId = userObj?.id
      if (userId) {
        console.error('Obteniendo grupos remotos para userId:', userId)
        const response = await controller.getRemoteGitLabGroups(userId)
        console.error('Respuesta de grupos remotos:', response)
        remoteGroups.value = response.groups
      }
    }
  } catch (error) {
    console.error('Error fetching remote groups:', error)
    remoteGroups.value = []
  } finally {
    isLoadingRemoteGroups.value = false
  }
}

const importRemoteGroup = async (group: GitLabRemoteGroup): Promise<void> => {
  isImportingGroup.value = group.id
  
  try {
    const workspaceId = getWorkspaceId()
    
    // Debug: Ver la estructura del grupo
    console.error('Grupo a importar:', group)
    console.error('Subgrupos del grupo:', group.subgroups)
    
    // Función recursiva para obtener todos los subgrupos de un grupo
    const getAllSubgroups = (parentGroup: GitLabRemoteGroup, parentId: number | null = null): GitLabRemoteGroup[] => {
      // Asignar el parentId al grupo actual
      const groupWithParent = { ...parentGroup, parentId }
      const allGroups: GitLabRemoteGroup[] = [groupWithParent]
      
      if (parentGroup.subgroups && parentGroup.subgroups.length > 0) {
        parentGroup.subgroups.forEach(subgroup => {
          // Asignar el parentId al subgrupo (el ID del grupo padre)
          allGroups.push(...getAllSubgroups(subgroup, parentGroup.id))
        })
      }
      
      return allGroups
    }
    
    // Obtener todos los grupos y subgrupos del grupo seleccionado
    const groupsToCreate = getAllSubgroups(group, null) // El grupo raíz no tiene padre
    
    console.error('Grupos a crear con parentId asignado:', groupsToCreate.map(g => ({ 
      name: g.name, 
      id: g.id, 
      parentId: g.parentId,
      hasSubgroups: g.subgroups && g.subgroups.length > 0
    })))
    
    // Ordenar por jerarquía (padre primero, luego hijos)
    const sortedGroups = groupsToCreate.sort((a, b) => {
      if (a.id === group.id) return -1 // El grupo seleccionado va primero
      if (b.id === group.id) return 1
      return 0
    })
    
    // Mapa para almacenar los IDs creados (gitlabId -> nuevo ID)
    const createdGroupIds = new Map<number, number>()
    
    // Mostrar barra de progreso
    showProgress.value = true
    progressCurrent.value = 0
    progressTotal.value = sortedGroups.length
    
    // Crear grupos secuencialmente
    for (let i = 0; i < sortedGroups.length; i++) {
      const groupToCreate = sortedGroups[i]
      
      console.error(`Procesando grupo ${i + 1}/${sortedGroups.length}:`, groupToCreate.name)
      console.error(`ParentId del grupo ${groupToCreate.name}:`, groupToCreate.parentId)
      
      // Determinar el parentGroupId correcto
      let parentGroupId: number | null = null
      
      if (groupToCreate.parentId !== null && groupToCreate.parentId !== undefined) {
        // Buscar el ID creado del padre
        const parentCreatedId = createdGroupIds.get(groupToCreate.parentId)
        if (parentCreatedId) {
          parentGroupId = parentCreatedId
          console.error(`Usando padre creado: ${parentCreatedId} para ${groupToCreate.name}`)
        } else {
          console.error(`Parent group ${groupToCreate.parentId} not found for group ${groupToCreate.name}`)
          continue // Saltar este grupo si no se encontró el padre
        }
      }
      
      // Crear el grupo y esperar la respuesta
      const createdGroup = await controller.createGitLabGroup({
        name: groupToCreate.name,
        description: groupToCreate.description || '',
        visibility: groupToCreate.visibility,
        parentGroupId: parentGroupId,
        workspaceId,
        gitlabId: groupToCreate.id // Incluir el gitlabId para grupos existentes
      })
      
      console.error(`Grupo creado exitosamente: ${groupToCreate.name} -> ID: ${createdGroup.id}`)
      
      // Guardar el ID creado para usar como padre de los hijos
      createdGroupIds.set(groupToCreate.id, createdGroup.id)
      
      // Actualizar progreso
      progressCurrent.value = i + 1
    }
    
    // Ocultar barra de progreso
    showProgress.value = false
    
    // Recargar grupos
    await fetchGroups()
    // Mostrar toast de éxito
    showToast('bg-success', 'Success', t('group_and_subgroups_imported_successfully'))
  } catch (error) {
    console.error('Error importing group:', error)
    showToast('bg-danger', 'Error', t('error_importing_group'))
  } finally {
    isImportingGroup.value = null
    showProgress.value = false
  }
}

const deleteGroup = async (group: GitLabGroup): Promise<void> => {
  try {
    await controller.deleteGitLabGroup(group.id)
    await fetchGroups()
    showToast('bg-success', 'Success', `Group "${group.name}" deleted successfully!`)
  } catch (error) {
    console.error('Error deleting group:', error)
    showToast('bg-danger', 'Error', 'Failed to delete group. Please try again.')
  }
}

const createGroup = async (): Promise<void> => {
  if (!newGroup.value.name.trim()) return
  
  isCreatingGroup.value = true
  try {
    const workspaceId = getWorkspaceId()
    await controller.createGitLabGroup({
      name: newGroup.value.name,
      description: newGroup.value.description,
      visibility: newGroup.value.visibility,
      parentGroupId: newGroup.value.parentGroupId,
      workspaceId
      // No se incluye gitlabId para grupos nuevos creados manualmente
    })
    
    // Limpiar formulario
    newGroup.value = {
      name: '',
      description: '',
      visibility: 'private',
      parentGroupId: null
    }
    
    showAddGroupModal.value = false
    
    // Recargar grupos para actualizar el árbol
    await fetchGroups()
    
    // Mostrar mensaje de éxito
    showToast('bg-success', 'Success', t('group_created_successfully'))
  } catch (error) {
    console.error('Error creating group:', error)
    showToast('bg-danger', 'Error', t('error_creating_group'))
  } finally {
    isCreatingGroup.value = false
  }
}

// Nuevas funciones para manejar eventos del diagrama
const handleGroupCreated = async (groupData: GitLabGroup): Promise<void> => {
  try {
    const workspaceId = getWorkspaceId()
    const createdGroup = await controller.createGitLabGroup({
      name: groupData.name,
      description: groupData.description || '',
      visibility: groupData.visibility,
      parentGroupId: groupData.parentGroupId,
      workspaceId
    })
    
    // Recargar grupos para actualizar el diagrama
    await fetchGroups()
    
    console.error('Group created successfully:', createdGroup)
  } catch (error) {
    console.error('Error creating group from diagram:', error)
  }
}

const handleGroupUpdated = async (groupData: GitLabGroup): Promise<void> => {
  try {
    const updatedGroup = await controller.updateGitLabGroup(groupData.id, {
      name: groupData.name,
      description: groupData.description || '',
      visibility: groupData.visibility
    })
    
    // Recargar grupos para actualizar el diagrama
    await fetchGroups()
    
    console.error('Group updated successfully:', updatedGroup)
  } catch (error) {
    console.error('Error updating group from diagram:', error)
  }
}

onMounted(() => {
  fetchGroups()
  fetchRemoteGroups()
})
</script>

<style lang="scss" scoped>
@import './gitlab-page.style.scss';

.progress-container {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #dee2e6;
}

.groups-tree {
  max-height: 600px;
  overflow-y: auto;
}

.group-node {
  border-left: 2px solid #e9ecef;
  margin-left: 10px;
}

.group-content {
  background: #f8f9fa;
  border-radius: 0.25rem;
  margin-bottom: 0.5rem;
  transition: background-color 0.2s;
  
  &:hover {
    background: #e9ecef;
  }
}

.remote-groups-list {
  max-height: 500px;
  overflow-y: auto;
}

.remote-group-item {
  padding: 0.75rem;
  border-bottom: 1px solid #dee2e6;
  
  &:last-child {
    border-bottom: none;
  }
}

.modal {
  z-index: 1050;
}
</style>

