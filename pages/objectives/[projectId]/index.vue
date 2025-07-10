<template>
  <div>
    <NuxtLayout>
      <Navbar @logout="handleLogout" />
      <hr>
      <div class="dashboard-wrapper container">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div class="d-flex align-items-center">
            <button class="btn btn-link p-0 me-2" style="font-size: 1.5rem;" @click="goBackToProjects">
              <i class="bi bi-caret-left" />
            </button>
            <h2 class="mb-0">
              {{ t('objectives_for_project') }} <span class="fw-bold">{{ project?.name }}</span>
            </h2>
          </div>
          <button class="btn btn-primary" @click="openCreateModal">{{ t('new_objective') }}</button>
        </div>

        <div class="card mb-3">
          <div class="card-body">
            <div class="row">
              <div class="col-12 col-md-6">
                <h5 class="card-title">{{ t('project_details') }}</h5>
                <p class="card-text mb-1">
                  {{ t('project_name') }}: <span class="fw-bold">{{ project?.name }}</span>
                </p>
                <p class="card-text mb-1">
                  {{ t('project_description') }}: {{ project?.description }}
                </p>
                <p class="card-text mb-1">{{ t('project_code') }}: {{ project?.code }}</p>
                <p class="card-text mb-1">{{ t('project_status') }}: {{ project?.status }}</p>
                <p class="card-text mb-1">
                  {{ t('project_manager') }}:
                  {{ project?.personId ? getPersonName(project.personId) : 'N/A' }}
                </p>
                <p class="card-text mb-1">
                  {{ t('category') }}:
                  {{ project?.categoryId ? getCategoryName(project.categoryId) : 'N/A' }}
                </p>
                <div class="d-flex gap-2 mt-3">
                  <button
                    class="btn btn-success btn-sm"
                    :disabled="isSyncingAsana"
                    @click="syncProjectWithAsana"
                  >
                    <span
                      v-if="isSyncingAsana"
                      class="spinner-border spinner-border-sm me-2"
                      role="status"
                    />
                    <i class="bi bi-link-45deg me-1" /> {{ t('link_with_asana') }}
                  </button>
                  <button
                    class="btn btn-info btn-sm"
                    :disabled="Number(project?.webhookOn) === 1 || isCreatingWebhook"
                    @click="openAsanaWebhookModal"
                  >
                    <span v-if="isCreatingWebhook" class="spinner-border spinner-border-sm me-2" role="status" />
                    <i class="bi bi-bell" /> {{ t('asana_monitoring') }}
                  </button>
                  <div v-if="project !== null" class="align-self-center ms-2">
                    <div class="form-check form-switch">
                      <input
                        id="btn-autoSync-toggle"
                        v-model="autoSyncValueProxy"
                        class="form-check-input"
                        type="checkbox"
                        :disabled="isUpdatingAutoSync"
                      >
                      <label class="form-check-label" for="btn-autoSync-toggle">
                        <span v-if="isUpdatingAutoSync" class="spinner-border spinner-border-sm me-2" role="status" />
                        AutoSync
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="col-12 col-md-6 d-flex flex-column justify-content-start align-items-stretch"
              >
                <ObjectiveActivityChart
                  :objectives="objectivesForChart"
                  :logs="activityLogs"
                  :scale="chartScale"
                  @update:scale="(val) => (chartScale = val as ScaleType)"
                />
              </div>
            </div>
            <div v-if="isAnalysis" class="mt-4 d-flex flex-column align-items-end">
              <div
                class="progress w-50 mb-2"
                role="progressbar"
                aria-label="Animated striped example"
                aria-valuenow="0"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 1px; min-width: 200px"
              >
                <div
                  class="progress-bar progress-bar-striped progress-bar-animated bg-info"
                  style="width: 100%"
                />
              </div>
              <div
                class="progress w-50"
                role="progressbar"
                aria-label="Animated striped example"
                aria-valuenow="0"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 20px; min-width: 200px"
              >
                <div
                  class="progress-bar progress-bar-striped progress-bar-animated bg-info"
                  style="width: 100%"
                />
              </div>
              <div class="text-end mt-2 text-info fw-bold w-50">En fase de análisis</div>
            </div>
            <div v-else class="mt-4 d-flex flex-column align-items-end">
              <div
                class="progress w-50 mb-2"
                role="progressbar"
                aria-label="Progreso del proyecto (delgado)"
                :aria-valuenow="progressPercent"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 1px; min-width: 200px"
              >
                <div class="progress-bar bg-success" :style="`width: ${progressPercent}%`" />
              </div>
              <div
                class="progress w-50"
                role="progressbar"
                aria-label="Progreso del proyecto"
                :aria-valuenow="progressPercent"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 20px; min-width: 200px; position: relative"
              >
                <div
                  class="progress-bar bg-success d-flex align-items-center justify-content-end pe-3"
                  :style="`width: ${progressPercent}%;`"
                >
                  <span
                    v-if="progressPercent > 5"
                    class="fw-bold text-black"
                    style="position: absolute; right: 10px"
                  >
                    {{ t('progress') }} {{ progressPercent }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mb-3 d-flex align-items-center" style="max-width: 400px">
          <input
            v-model="search"
            type="text"
            class="form-control me-2"
            :placeholder="t('search_objective_placeholder')"
            @keyup.enter="onSearch"
          >
          <button class="btn btn-primary" @click="onSearch">
            <i class="bi bi-search" />
          </button>
        </div>

        <div class="row g-4">
          <div
            v-for="objective in filteredAndSortedObjectives"
            :key="objective.id"
            class="col-12 col-md-6 d-flex"
          >
            <div class="card h-100 w-100">
              <div class="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 class="card-title">{{ objective.name }}</h5>
                  <p class="card-text mb-1">
                    {{ t('objective_description') }}: {{ objective.objective }}
                  </p>
                  <p v-if="objective.code" class="card-text mb-1">
                    {{ t('objective_code') }}: {{ objective.code }}
                  </p>
                  <p class="card-text">
                    <small class="text-secondary">{{ t('created_at') }}:
                      {{
                        objective.createdAt
                          ? new Date(objective.createdAt).toLocaleDateString()
                          : 'N/A'
                      }}</small>
                  </p>
                </div>
                <div class="d-flex justify-content-between gap-2 mt-3">
                  <button
                    class="btn btn-outline-info btn-sm flex-fill"
                    @click="viewTasks(objective.id)"
                  >
                    <i class="bi bi-list-task" />
                    {{ t('view_tasks') }}
                  </button>
                  <button
                    class="btn btn-outline-secondary btn-sm flex-fill"
                    @click="openEditModal(objective)"
                  >
                    <i class="bi bi-pencil" />
                  </button>
                  <button
                    class="btn btn-outline-danger btn-sm flex-fill"
                    @click="openDeleteModal(objective)"
                  >
                    <i class="bi bi-trash" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="!filteredAndSortedObjectives.length" class="alert alert-info mt-3" role="alert">
          {{ t('no_objectives_found') }}
        </div>

        <!-- Create Objective Modal -->
        <div
          id="createObjectiveModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="createObjectiveModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="createObjectiveModalLabel" class="modal-title">
                  {{ t('create_new_objective') }}
                </h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveNewObjective">
                  <div class="mb-3">
                    <label for="objectiveName" class="form-label">{{ t('objective_name') }}</label>
                    <input
                      id="objectiveName"
                      v-model="newObjective.name"
                      type="text"
                      class="form-control"
                      required
                    >
                  </div>
                  <div class="mb-3">
                    <label for="objectiveDescription" class="form-label">{{
                      t('objective_description')
                    }}</label>
                    <textarea
                      id="objectiveDescription"
                      v-model="newObjective.objective"
                      class="form-control"
                      rows="3"
                      required
                    />
                  </div>
                  <button type="submit" class="btn btn-primary" :disabled="isCreating">
                    <span
                      v-if="isCreating"
                      class="spinner-border spinner-border-sm me-2"
                      role="status"
                    />
                    {{ isCreating ? t('saving') : t('save') }}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- Edit Objective Modal -->
        <div
          id="editObjectiveModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="editObjectiveModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="editObjectiveModalLabel" class="modal-title">{{ t('edit_objective') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveEditedObjective">
                  <div class="mb-3">
                    <label for="editObjectiveName" class="form-label">{{
                      t('objective_name')
                    }}</label>
                    <input
                      id="editObjectiveName"
                      v-model="editedObjective.name"
                      type="text"
                      class="form-control"
                      required
                    >
                  </div>
                  <div class="mb-3">
                    <label for="editObjectiveDescription" class="form-label">{{
                      t('objective_description')
                    }}</label>
                    <textarea
                      id="editObjectiveDescription"
                      v-model="editedObjective.objective"
                      class="form-control"
                      rows="3"
                      required
                    />
                  </div>
                  <div class="mb-3">
                    <label for="editObjectiveCode" class="form-label">{{
                      t('objective_code')
                    }}</label>
                    <input
                      id="editObjectiveCode"
                      v-model="editedObjective.code"
                      type="text"
                      class="form-control"
                      disabled
                    >
                  </div>
                  <button type="submit" class="btn btn-primary" :disabled="isUpdating">
                    <span
                      v-if="isUpdating"
                      class="spinner-border spinner-border-sm me-2"
                      role="status"
                    />
                    {{ isUpdating ? t('saving') : t('save_changes') }}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- Delete Objective Confirmation Modal -->
        <div
          id="deleteObjectiveModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="deleteObjectiveModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header bg-danger text-white">
                <h5 id="deleteObjectiveModalLabel" class="modal-title">
                  {{ t('confirm_deletion') }}
                </h5>
                <button
                  type="button"
                  class="btn-close btn-close-white"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                {{ t('confirm_delete_objective_part1')
                }}<span class="fw-bold">{{ selectedObjectiveToDelete?.name }}</span>{{ t('confirm_delete_objective_part2') }}
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                  {{ t('cancel') }}
                </button>
                <button
                  type="button"
                  class="btn btn-danger"
                  :disabled="isDeleting"
                  @click="confirmDelete"
                >
                  <span
                    v-if="isDeleting"
                    class="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  {{ isDeleting ? t('deleting') : t('delete') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal de confirmación para restablecer monitoreo Asana -->
        <div
          id="asanaWebhookModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="asanaWebhookModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header bg-warning">
                <h5 id="asanaWebhookModalLabel" class="modal-title text-dark">
                  {{ t('confirm_monitoring_reset') }}
                </h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body text-dark">
                {{ t('monitoring_reset_description') }}
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                  {{ t('cancel') }}
                </button>
                <button
                  type="button"
                  class="btn btn-warning"
                  :disabled="isCreatingWebhook"
                  @click="confirmAsanaWebhook"
                >
                  <span
                    v-if="isCreatingWebhook"
                    class="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  {{ t('confirm') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Toast Container -->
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
              <button
                type="button"
                class="btn-close btn-close-white me-2 m-auto"
                data-bs-dismiss="toast"
                aria-label="Close"
              />
            </div>
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Modal, Toast } from 'bootstrap'
import { useI18n } from 'vue-i18n'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { ObjectivesPageController } from '../objectives-page.controller'
import type { ProjectEntity } from '@/src/features/projects/domain/entities/project.entity'
import { GetProjectByIdController } from '@/src/features/projects/infrastructure/controllers/get-project-by-id.controller'
import type { ObjectiveEntity } from '@/src/features/objectives/domain/entities/objective.entity'
import { DevelopersPageController } from '@/pages/developers/developers-page.controller'
import { ReadCategoryController } from '@/src/features/categories/infrastructure/controllers/read-category.controller'
import type { Person } from '@/src/features/auth/infrastructure/repositories/person.repository'
import type { CategoryEntity } from '@/src/features/categories/domain/entities/category.entity'
import { ReadTaskController } from '@/src/features/tasks/infrastructure/controllers/read-task.controller'
import type { TaskEntity } from '@/src/features/tasks/domain/entities/task.entity'
import ObjectiveActivityChart from '~/components/objective-activity-chart.vue'
import type { ScaleType } from '~/components/objective-activity-chart.vue'
import { getAsanaLogs } from '@/src/features/projects/infrastructure/repositories/get-asana-logs.repository.js'
import type { AsanaLog } from '@/src/features/projects/infrastructure/repositories/get-asana-logs.repository'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import { ProjectsPageController } from '@/pages/projects/projects-page.controller'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const objectivesPageController = new ObjectivesPageController()
const logoutController = new LogoutController()
const getProjectByIdController = new GetProjectByIdController()
const developersPageController = new DevelopersPageController()
const readCategoryController = new ReadCategoryController()
const readTaskController = new ReadTaskController()
const projectsPageController = new ProjectsPageController()

const projectId = ref<number>(Number(route.params.projectId))
const objectives = ref<ObjectiveEntity[]>([])
const project = ref<ProjectEntity | null>(null)

const people = ref<Person[]>([])
const categories = ref<CategoryEntity[]>([])

const page = ref(1)
const limit = ref(6)
const search = ref('')
const total = ref(0)
const totalPages = ref(1)

const filteredAndSortedObjectives = computed(() => {
  if (!search.value.trim()) return objectives.value
  const term = search.value.toLowerCase()
  return objectives.value.filter(
    (obj) => obj.name.toLowerCase().includes(term) || obj.objective.toLowerCase().includes(term)
  )
})

const newObjective = ref<
  Omit<ObjectiveEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'code'>
>({ projectId: projectId.value, name: '', objective: '' })
let createObjectiveModal: Modal | null = null

const editedObjective = ref<Partial<ObjectiveEntity> & { id: number }>({
  id: 0,
  projectId: projectId.value,
  name: '',
  objective: '',
  code: ''
})
let editObjectiveModal: Modal | null = null

const selectedObjectiveToDelete = ref<ObjectiveEntity | null>(null)
let deleteObjectiveModal: Modal | null = null

// Estados de carga para los botones
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)
const isSyncingAsana = ref(false)
const isCreatingWebhook = ref(false)
const isUpdatingAutoSync = ref(false)

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

const allTasks = ref<TaskEntity[]>([])
const isLoadingTasks = ref(false)

const activityLogs = ref<AsanaLog[]>([])
const chartScale = ref<ScaleType>('week')

const asanaWebhookModal = ref<Modal | null>(null)

const autoSyncValue = computed(() => {
  return !!project.value && project.value.autoSync === 1
})

const autoSyncValueProxy = computed({
  get() {
    const result = !!project.value && project.value.autoSync === 1
    return result
  },
  set(val: boolean) {
    handleAutoSyncChange(val)
  }
})

const handleAutoSyncChange = async (checked: boolean): Promise<void> => {
  if (!project.value) return
  isUpdatingAutoSync.value = true
  try {
    const res = await projectsPageController.updateAutoSync(project.value.id, checked ? 1 : 0)
    if (project.value) {
      project.value = { ...project.value, autoSync: res.autoSync }
    }
    showToast(
      checked ? t('auto_sync_enabled') : t('auto_sync_disabled'),
      'bg-success'
    )
  } catch {
    showToast(t('error_updating_auto_sync'), 'bg-danger')
  } finally {
    isUpdatingAutoSync.value = false
  }
}

const onAutoSyncSwitchChange = (event: Event): void => {
  const target = event.target as HTMLInputElement | null
  if (!target) return
  handleAutoSyncChange(target.checked)
}

const fetchProjectDetails = async (): Promise<void> => {
  try {
    const proyectoRecibido = await getProjectByIdController.getProjectById(projectId.value)
    // Forzamos autoSync a número para evitar problemas de comparación
    project.value = {
      ...proyectoRecibido,
      autoSync: Number(proyectoRecibido.autoSync)
    }
  } catch (error) {
    console.error('Error loading project details:', error)
    showToast(t('error_loading_project_details'), 'bg-danger')
  }
}

const fetchPeople = async (): Promise<void> => {
  try {
    people.value = await developersPageController.getPeople()
  } catch (error) {
    console.error('Error loading people:', error)
    showToast(t('error_loading_people'), 'bg-danger')
  }
}

const fetchCategories = async (): Promise<void> => {
  try {
    const res = await readCategoryController.getCategories(1, 100)
    categories.value = res.data
  } catch (error) {
    console.error('Error loading categories:', error)
    showToast(t('error_loading_categories'), 'bg-danger')
  }
}

const getPersonName = (personId: number): string => {
  const person = people.value.find((p) => p.id === personId)
  return person ? `${person.firstName} ${person.lastName} ${person.secondLastName || ''}` : 'N/A'
}

const getCategoryName = (categoryId: number): string => {
  const category = categories.value.find((c) => String(c.id) === String(categoryId))
  return category ? category.categoryName : 'N/A'
}

const fetchObjectives = async (): Promise<void> => {
  try {
    const res = await objectivesPageController.getObjectives(page.value, limit.value, search.value)
    objectives.value = res.data.filter(
      (objective: ObjectiveEntity) => objective.projectId === projectId.value
    )
    total.value = res.total
    totalPages.value = Math.ceil(objectives.value.length / limit.value)
  } catch (error) {
    console.error('Error loading objectives:', error)
    showToast(t('error_loading_objectives'), 'bg-danger')
  }
}

const openCreateModal = (): void => {
  newObjective.value = { projectId: projectId.value, name: '', objective: '' }
  if (createObjectiveModal) {
    createObjectiveModal.show()
  }
}

const saveNewObjective = async (): Promise<void> => {
  try {
    isCreating.value = true
    await objectivesPageController.createObjective({
      projectId: newObjective.value.projectId,
      name: newObjective.value.name,
      objective: newObjective.value.objective
    })
    if (project.value?.autoSync === 1) {
      await syncProjectWithAsana()
    }
    if (createObjectiveModal) {
      createObjectiveModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchObjectives()
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isCreating.value = false
  }
}

const openEditModal = (objective: ObjectiveEntity): void => {
  editedObjective.value = { ...objective }
  if (editObjectiveModal) {
    editObjectiveModal.show()
  }
}

const saveEditedObjective = async (): Promise<void> => {
  try {
    isUpdating.value = true
    if (editedObjective.value.id) {
      await objectivesPageController.updateObjective(
        editedObjective.value.id,
        editedObjective.value
      )
      if (project.value?.autoSync === 1) {
        await syncProjectWithAsana()
      }
      if (editObjectiveModal) {
        editObjectiveModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchObjectives()
    }
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isUpdating.value = false
  }
}

const openDeleteModal = (objective: ObjectiveEntity): void => {
  selectedObjectiveToDelete.value = objective
  if (deleteObjectiveModal) {
    deleteObjectiveModal.show()
  }
}

const confirmDelete = async (): Promise<void> => {
  try {
    if (selectedObjectiveToDelete.value) {
      isDeleting.value = true
      await objectivesPageController.deleteObjective(selectedObjectiveToDelete.value.id)
      if (deleteObjectiveModal) {
        deleteObjectiveModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchObjectives()
    }
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isDeleting.value = false
  }
}

const onSearch = async (): Promise<void> => {
  page.value = 1
  await fetchObjectives()
}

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

const goBackToProjects = (): void => {
  router.push('/projects')
}

const handleLogout = async (): Promise<void> => {
  try {
    await logoutController.logout()
    router.push('/login')
  } catch (error) {
    console.error('Error during logout:', error)
    // Manejar error silenciosamente
  }
}

const syncProjectWithAsana = async (): Promise<void> => {
  if (!project.value?.id) return
  try {
    isSyncingAsana.value = true
    const status = await objectivesPageController.asanaSyncProject(project.value.id)
    if (status === 200) {
      showToast(t('asana_link_success'), 'bg-success')
    } else if (status === 403) {
      showToast(t('asana_link_error_403'), 'bg-danger')
    } else if (status === 500) {
      showToast(t('asana_link_error_500'), 'bg-danger')
    } else {
      showToast(t('asana_link_error'), 'bg-danger')
    }
  } catch (error) {
    showToast(t('asana_link_error'), 'bg-danger')
    console.error('Error syncing project with Asana:', error)
  } finally {
    isSyncingAsana.value = false
  }
}

const viewTasks = (objectiveId: number): void => {
  router.push(`/tasks/${objectiveId}`)
}

async function fetchAllTasksForObjectives(): Promise<void> {
  isLoadingTasks.value = true
  const tasks: TaskEntity[] = []
  for (const obj of objectives.value) {
    try {
      const res = await readTaskController.getTasks(1, 1000, '', obj.id)
      tasks.push(...res.data)
    } catch {
      // ignorar error de un objetivo
    }
  }
  allTasks.value = tasks
  isLoadingTasks.value = false
}

watch(objectives, () => {
  fetchAllTasksForObjectives()
})

const fetchAsanaLogs = async (): Promise<void> => {
  try {
    if (!project.value?.id) return
    activityLogs.value = await getAsanaLogs(project.value.id)
  } catch {
    activityLogs.value = []
  }
}

onMounted(() => {
  fetchProjectDetails()
  fetchObjectives()
  fetchPeople()
  fetchCategories()
  fetchAsanaLogs()

  // Inicializar modales
  const createModalElement = document.getElementById('createObjectiveModal')
  if (createModalElement) {
    createObjectiveModal = new Modal(createModalElement)
  }

  const editModalElement = document.getElementById('editObjectiveModal')
  if (editModalElement) {
    editObjectiveModal = new Modal(editModalElement)
  }

  const deleteModalElement = document.getElementById('deleteObjectiveModal')
  if (deleteModalElement) {
    deleteObjectiveModal = new Modal(deleteModalElement)
  }

  // Inicializar toast
  const toastElement = document.querySelector('.toast')
  if (toastElement) {
    toastInstance = new Toast(toastElement)
  }

  const webhookModalElement = document.getElementById('asanaWebhookModal')
  if (webhookModalElement) {
    asanaWebhookModal.value = new Modal(webhookModalElement)
  }
})

watch(project, () => {
  fetchAsanaLogs()
})

const progressPercent = computed(() => {
  if (!allTasks.value.length) return 0
  const totalWeight = allTasks.value.reduce((sum, t) => sum + (Number(t.complexityGrade) || 1), 0)
  const doneWeight = allTasks.value
    .filter((t) => t.status === 'done')
    .reduce((sum, t) => sum + (Number(t.complexityGrade) || 1), 0)
  if (totalWeight === 0) return 0
  return Math.round((doneWeight / totalWeight) * 100)
})

const isAnalysis = computed(() => objectives.value.length === 0 || allTasks.value.length === 0)

const objectivesForChart = computed(() =>
  filteredAndSortedObjectives.value.map((obj) => ({
    id: obj.id,
    name: obj.name,
    gid: obj.code || obj.id // Usar code como gid si existe, si no el id
  }))
)

const openAsanaWebhookModal = (): void => {
  if (asanaWebhookModal.value) asanaWebhookModal.value.show()
}

const confirmAsanaWebhook = (): void => {
  if (asanaWebhookModal.value) asanaWebhookModal.value.hide()
  createAsanaWebhook()
}

const createAsanaWebhook = async (): Promise<void> => {
  if (!project.value?.id) return
  isCreatingWebhook.value = true
  const axios = createAxiosInstance('asana')
  try {
    const response = await axios.post(`/projects/${project.value.id}/webhooks`)
    if (response.status === 201) {
      showToast(t('webhook_created_successfully'), 'bg-success')
    } else {
      showToast(t('error_creating_webhook'), 'bg-danger')
    }
  } catch {
    showToast(t('error_creating_webhook'), 'bg-danger')
  } finally {
    isCreatingWebhook.value = false
  }
}

defineExpose({
  openCreateModal,
  saveNewObjective,
  openEditModal,
  saveEditedObjective,
  openDeleteModal,
  confirmDelete,
  onSearch,
  viewTasks,
  progressPercent,
  autoSyncValue,
  onAutoSyncSwitchChange,
  goBackToProjects,
  openAsanaWebhookModal,
  confirmAsanaWebhook
})
</script>

<style lang="scss" scoped>
@import '../objectives-page.style.scss';
</style>
