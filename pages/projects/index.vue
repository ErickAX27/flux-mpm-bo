<template>
  <div>
    <NuxtLayout>
      <Navbar @logout="handleLogout" />
      <div class="dashboard-wrapper container">
        <!-- Tarjeta de encabezado -->
        <div class="header-card">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h2>{{ t('projects') }}</h2>
            <button class="btn btn-primary" @click="openCreateModal">{{ t('new_project') }}</button>
          </div>
          <div class="d-flex align-items-center" style="max-width: 400px">
            <input
              v-model="search"
              type="text"
              class="form-control me-2"
              :placeholder="t('search_project_placeholder')"
              @keyup.enter="onSearch"
            >
            <button class="btn btn-primary" @click="onSearch">
              <i class="bi bi-search" />
            </button>
          </div>
        </div>

        <!-- Contenedor de tarjetas de proyectos -->
        <div class="cards-container">
          <div class="row g-2">
            <div
              v-for="proj in filteredAndSortedProjects"
              :key="proj.id"
              class="col-12 col-sm-6 col-lg-4 d-flex"
            >
              <div class="card h-100 w-100 d-flex flex-column justify-content-between p-3">
                <div class="d-flex align-items-center mb-3" style="gap: 1rem">
                  <img
                    :src="proj.photo || '/missing.png'"
                    alt="Project Image"
                    style="
                      width: 64px;
                      height: 64px;
                      object-fit: cover;
                      border-radius: 0.7rem;
                      background: #f0f0f0;
                      border: 1px solid #eee;
                    "
                  >
                  <div class="flex-grow-1">
                    <h5 class="card-title mb-1">{{ proj.name }}</h5>
                    <div class="text-secondary" style="font-size: 0.95rem">
                      {{ t('status') }}: <span class="fw-bold">{{ t(proj.status) }}</span>
                    </div>
                    <div class="text-secondary" style="font-size: 0.95rem">
                      {{ t('project_manager') }}:
                      <span class="fw-bold">{{ getPersonName(proj.personId) }}</span>
                    </div>
                  </div>
                </div>
                <div class="btn-group mt-2">
                  <button class="btn btn-outline-info btn-sm" @click="viewProjectDetails(proj.id)">
                    <i class="bi bi-eye" />
                  </button>
                  <button class="btn btn-outline-secondary btn-sm" @click="openEditModal(proj)">
                    <i class="bi bi-pencil" />
                  </button>
                  <button class="btn btn-outline-danger btn-sm" @click="openDeleteModal(proj)">
                    <i class="bi bi-trash" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Create Project Modal -->
        <div
          id="createProjectModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="createProjectModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="createProjectModalLabel" class="modal-title">{{ t('new_project') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveNewProject">
                  <div class="mb-3">
                    <label for="projectName" class="form-label">{{ t('project_name') }}</label>
                    <input
                      id="projectName"
                      v-model="newProject.name"
                      type="text"
                      class="form-control"
                      required
                    >
                  </div>
                  <div class="mb-3">
                    <label for="projectDescription" class="form-label">{{
                      t('description')
                    }}</label>
                    <textarea
                      id="projectDescription"
                      v-model="newProject.description"
                      class="form-control"
                      rows="3"
                      required
                    />
                  </div>
                  <div class="mb-3">
                    <label for="projectPhoto" class="form-label">{{
                      t('project_photo_url')
                    }}</label>
                    <input
                      id="projectPhoto"
                      v-model="newProject.photo"
                      type="url"
                      class="form-control"
                    >
                  </div>
                  <div class="mb-3">
                    <label for="projectStatus" class="form-label">{{ t('project_status') }}</label>
                    <select
                      id="projectStatus"
                      v-model="newProject.status"
                      class="form-select"
                      required
                    >
                      <option value="">{{ t('select_status') }}</option>
                      <option value="analysis">{{ t('analysis') }}</option>
                      <option value="active">{{ t('active') }}</option>
                      <option value="pause">{{ t('pause') }}</option>
                      <option value="finished">{{ t('finished') }}</option>
                      <option value="cancelled">{{ t('cancelled') }}</option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label for="projectPerson" class="form-label">{{ t('project_manager') }}</label>
                    <select
                      id="projectPerson"
                      v-model.number="newProject.personId"
                      class="form-select"
                      required
                    >
                      <option v-for="person in people" :key="person.id" :value="person.id">
                        {{ person.firstName }} {{ person.lastName }} {{ person.secondLastName }}
                      </option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label for="projectCategory" class="form-label">{{ t('category') }}</label>
                    <select
                      id="projectCategory"
                      v-model.number="newProject.categoryId"
                      class="form-select"
                      required
                    >
                      <option
                        v-for="category in categories"
                        :key="category.id"
                        :value="category.id"
                      >
                        {{ category.categoryName }} - {{ category.code }}
                      </option>
                    </select>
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

        <!-- Edit Project Modal (similar structure to Create, but for updates) -->
        <div
          id="editProjectModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="editProjectModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="editProjectModalLabel" class="modal-title">{{ t('edit_project') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveEditedProject">
                  <div class="mb-3">
                    <label for="editProjectName" class="form-label">{{ t('project_name') }}</label>
                    <input
                      id="editProjectName"
                      v-model="editedProject.name"
                      type="text"
                      class="form-control"
                      required
                      disabled
                    >
                  </div>
                  <div class="mb-3">
                    <label for="editProjectDescription" class="form-label">{{
                      t('description')
                    }}</label>
                    <textarea
                      id="editProjectDescription"
                      v-model="editedProject.description"
                      class="form-control"
                      rows="3"
                      required
                    />
                  </div>
                  <div class="mb-3">
                    <label for="editProjectPhoto" class="form-label">{{
                      t('project_photo_url')
                    }}</label>
                    <input
                      id="editProjectPhoto"
                      v-model="editedProject.photo"
                      type="url"
                      class="form-control"
                    >
                  </div>
                  <div class="mb-3">
                    <label for="editProjectStatus" class="form-label">{{
                      t('project_status')
                    }}</label>
                    <select
                      id="editProjectStatus"
                      v-model="editedProject.status"
                      class="form-select"
                      required
                    >
                      <option value="">{{ t('select_status') }}</option>
                      <option value="analysis">{{ t('analysis') }}</option>
                      <option value="active">{{ t('active') }}</option>
                      <option value="pause">{{ t('pause') }}</option>
                      <option value="finished">{{ t('finished') }}</option>
                      <option value="cancelled">{{ t('cancelled') }}</option>
                    </select>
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

        <!-- Delete Project Confirmation Modal -->
        <div
          id="deleteProjectModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="deleteProjectModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header bg-danger text-white">
                <h5 id="deleteProjectModalLabel" class="modal-title">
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
                {{ t('confirm_delete_project_part1')
                }}<span class="fw-bold">{{ selectedProjectToDelete?.name }}</span>{{ t('confirm_delete_project_part2') }}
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
import { ref, onMounted, watch, computed } from 'vue'
import { ProjectsPageController } from './projects-page.controller'
import { Modal, Toast } from 'bootstrap'
import { useI18n } from 'vue-i18n'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { useRouter } from 'vue-router'
import type { ProjectEntity } from '@/src/features/projects/domain/entities/project.entity'
import { DevelopersPageController } from '@/pages/developers/developers-page.controller'
import { ReadCategoryController } from '@/src/features/categories/infrastructure/controllers/read-category.controller'
import type { Person } from '@/src/features/auth/infrastructure/repositories/person.repository'
import type { CategoryEntity } from '@/src/features/categories/domain/entities/category.entity'

const { t } = useI18n()
const router = useRouter()

const controller = new ProjectsPageController()
const logoutController = new LogoutController()
const developersPageController = new DevelopersPageController()
const readCategoryController = new ReadCategoryController()

const projects = ref<ProjectEntity[]>([])
const search = ref('')

const people = ref<Person[]>([])
const categories = ref<CategoryEntity[]>([])

const newProject = ref<
  Omit<ProjectEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'code'>
>({ name: '', description: '', status: 'analysis', photo: '', personId: 0, categoryId: 0 })
let createProjectModal: Modal | null = null

const editedProject = ref<Partial<ProjectEntity> & { id: number }>({
  id: 0,
  name: '',
  description: '',
  status: 'analysis',
  photo: '',
  personId: 0,
  categoryId: 0
})
let editProjectModal: Modal | null = null

const selectedProjectToDelete = ref<ProjectEntity | null>(null)
let deleteProjectModal: Modal | null = null

// Estados de carga para los botones
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

interface ApiError {
  response?: {
    status: number;
    data?: unknown;
  };
}

const fetchProjects = async (): Promise<void> => {
  const workspaceId = localStorage.getItem('selectedWorkspaceId')
  const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
  if (!workspaceIdNumber) {
    showToast(t('select_workspace_first'), 'bg-warning')
    return
  }
  try {
    const res = await controller.getProjects(1, 1000, search.value, workspaceIdNumber)
    projects.value = res.data
  } catch (error) {
    console.error('Error loading projects:', error)
    showToast(t('error_loading_projects'), 'bg-danger')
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
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    const res = await readCategoryController.getCategories(1, 100, '', workspaceIdNumber)
    categories.value = res.data
  } catch (error) {
    console.error('Error loading categories:', error)
    showToast(t('error_loading_categories'), 'bg-danger')
  }
}

const getPersonName = (personId: number): string => {
  const person = (people.value ?? []).find((p) => p.id === personId)
  return person ? `${person.firstName} ${person.lastName} ${person.secondLastName || ''}` : 'N/A'
}

const onSearch = (): void => {
  fetchProjects()
}

const openCreateModal = (): void => {
  newProject.value = {
    name: '',
    description: '',
    status: 'analysis',
    photo: '',
    personId: 0,
    categoryId: 0
  }
  if (createProjectModal) {
    createProjectModal.show()
  }
}

const saveNewProject = async (): Promise<void> => {
  try {
    isCreating.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    await controller.createProject(newProject.value, workspaceIdNumber)
    if (createProjectModal) {
      createProjectModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchProjects()
  } catch (error: unknown) {
    const apiError = error as ApiError
    if (apiError.response?.status === 400) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isCreating.value = false
  }
}

const openEditModal = (project: ProjectEntity): void => {
  editedProject.value = { ...project }
  if (editProjectModal) {
    editProjectModal.show()
  }
}

const saveEditedProject = async (): Promise<void> => {
  try {
    isUpdating.value = true
    if (editedProject.value.id) {
      const workspaceId = localStorage.getItem('selectedWorkspaceId')
      const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
      const dataToUpdate = {
        description: editedProject.value.description,
        status: editedProject.value.status,
        photo: editedProject.value.photo
      }
      await controller.updateProject(editedProject.value.id, dataToUpdate, workspaceIdNumber)
      if (editProjectModal) {
        editProjectModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchProjects()
    }
  } catch (error: unknown) {
    const apiError = error as ApiError
    if (apiError.response?.status === 400) {
      showToast(t('validation_error'), 'bg-warning')
    } else if (apiError.response?.status === 404) {
      showToast(t('project_not_found'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isUpdating.value = false
  }
}

const openDeleteModal = (project: ProjectEntity): void => {
  selectedProjectToDelete.value = project
  if (deleteProjectModal) {
    deleteProjectModal.show()
  }
}

const confirmDelete = async (): Promise<void> => {
  try {
    if (selectedProjectToDelete.value) {
      isDeleting.value = true
      await controller.deleteProject(selectedProjectToDelete.value.id)
      if (deleteProjectModal) {
        deleteProjectModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchProjects()
    }
  } catch (error: unknown) {
    const apiError = error as ApiError
    if (apiError.response?.status === 404) {
      showToast(t('project_not_found'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isDeleting.value = false
  }
}

const showToast = (message: string, bgClass: string): void => {
  if (liveToast.value) {
    const toastElement = liveToast.value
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

const handleLogout = async (): Promise<void> => {
  try {
    await logoutController.logout()
    router.push('/login')
  } catch (error) {
    console.error('Error during logout:', error)
    // Manejar error silenciosamente
  }
}

const viewProjectDetails = (id: number): void => {
  router.push(`/objectives/${id}`)
}

const filteredAndSortedProjects = computed(() => {
  if (!search.value.trim()) return projects.value
  const term = search.value.toLowerCase()
  return [
    ...projects.value.filter(
      (p) => p.name.toLowerCase().includes(term) || (p.code && p.code.toLowerCase().includes(term))
    ),
    ...projects.value.filter(
      (p) =>
        !p.name.toLowerCase().includes(term) && !(p.code && p.code.toLowerCase().includes(term))
    )
  ]
})

onMounted(() => {
  fetchProjects()
  fetchPeople()
  fetchCategories()

  // Inicializar modales
  const createModalElement = document.getElementById('createProjectModal')
  if (createModalElement) {
    createProjectModal = new Modal(createModalElement)
  }

  const editModalElement = document.getElementById('editProjectModal')
  if (editModalElement) {
    editProjectModal = new Modal(editModalElement)
  }

  const deleteModalElement = document.getElementById('deleteProjectModal')
  if (deleteModalElement) {
    deleteProjectModal = new Modal(deleteModalElement)
  }

  // Inicializar toast
  const toastElement = document.querySelector('.toast')
  if (toastElement) {
    toastInstance = new Toast(toastElement)
  }
})

// Observar cambios en la búsqueda para recargar proyectos
watch(search, () => {
  onSearch()
})
</script>

<style lang="scss" scoped>
@import './projects-page.style.scss';
</style>
