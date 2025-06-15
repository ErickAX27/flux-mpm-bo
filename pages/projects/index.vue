<template>
  <div>
    <Navbar @logout="handleLogout" />
    <div class="dashboard-wrapper container">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2>{{ t('projects') }}</h2>
        <button class="btn btn-primary" @click="openCreateModal">{{ t('new_project') }}</button>
      </div>
      <div class="mb-3">
        <input
          v-model="search"
          type="text"
          class="form-control"
          :placeholder="t('search_project_placeholder')"
          @input="onSearch"
        >
      </div>
      <div class="row g-3">
        <div v-for="proj in projects" :key="proj.id" class="col-md-4">
          <div class="card h-100">
            <img
              :src="proj.photo || '/missing.png'"
              class="card-img-top project-image"
              alt="Project Image"
            >
            <div class="card-body">
              <h5 class="card-title">{{ proj.name }}</h5>
              <p class="card-text mb-1">{{ t('description') }}: {{ proj.description }}</p>
              <p class="card-text mb-1">{{ t('status') }}: {{ t(proj.status) }}</p>
              <p class="card-text mb-1">
                {{ t('project_manager') }}: {{ getPersonName(proj.personId) }}
              </p>
              <p class="card-text mb-1">
                {{ t('category') }}: {{ getCategoryName(proj.categoryId) }}
              </p>
              <div class="d-flex justify-content-end gap-2">
                <button class="btn btn-info btn-sm" @click="viewProjectDetails(proj.id)">
                  {{ t('details') }}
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
      <nav class="mt-4">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: page === 1 }">
            <button class="page-link" :disabled="page === 1" @click="changePage(page - 1)">
              {{ t('previous') }}
            </button>
          </li>
          <li v-for="p in totalPages" :key="p" class="page-item" :class="{ active: p === page }">
            <button class="page-link" @click="changePage(p)">{{ p }}</button>
          </li>
          <li class="page-item" :class="{ disabled: page === totalPages }">
            <button class="page-link" :disabled="page === totalPages" @click="changePage(page + 1)">
              {{ t('next') }}
            </button>
          </li>
        </ul>
      </nav>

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
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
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
                  <label for="projectDescription" class="form-label">{{ t('description') }}</label>
                  <textarea
                    id="projectDescription"
                    v-model="newProject.description"
                    class="form-control"
                    rows="3"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label for="projectPhoto" class="form-label">{{ t('project_photo_url') }}</label>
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
                    <option v-for="category in categories" :key="category.id" :value="category.id">
                      {{ category.categoryName }}
                    </option>
                  </select>
                </div>
                <button type="submit" class="btn btn-primary">{{ t('save') }}</button>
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
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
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
                <button type="submit" class="btn btn-primary">{{ t('save_changes') }}</button>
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
              <h5 id="deleteProjectModalLabel" class="modal-title">{{ t('confirm_deletion') }}</h5>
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
              <button type="button" class="btn btn-danger" @click="confirmDelete">
                {{ t('delete') }}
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
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { ref, onMounted, watch } from 'vue'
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
const total = ref(0)
const page = ref(1)
const limit = ref(6)
const search = ref('')
const totalPages = ref(1)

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

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

interface ApiError {
  response?: {
    status: number;
    data?: unknown;
  };
}

const fetchProjects = async (): Promise<void> => {
  try {
    const res = await controller.getProjects(page.value, limit.value, search.value)
    projects.value = res.data
    total.value = res.total
    totalPages.value = Math.ceil(total.value / limit.value)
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
    const res = await readCategoryController.getCategories(1, 100)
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

const getCategoryName = (categoryId: number): string => {
  const category = (categories.value ?? []).find((c) => String(c.id) === String(categoryId))
  return category ? category.categoryName : 'N/A'
}

const changePage = (newPage: number): void => {
  page.value = newPage
  fetchProjects()
}

const onSearch = (): void => {
  page.value = 1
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
    await controller.createProject(newProject.value)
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
    if (editedProject.value.id) {
      const dataToUpdate = {
        description: editedProject.value.description,
        status: editedProject.value.status,
        photo: editedProject.value.photo
      }
      await controller.updateProject(editedProject.value.id, dataToUpdate)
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
