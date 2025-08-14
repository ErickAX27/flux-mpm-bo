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
                <div class="d-flex align-items-center mb-3" style="gap: 1rem; position: relative">
                  <span v-if="proj.projectGid" class="asana-gid-icon text-success">
                    <i class="bi bi-broadcast" />
                  </span>
                  <span v-else class="asana-gid-icon text-secondary">
                    <i class="bi bi-broadcast" />
                  </span>
                  <img
                    :src="proj.photo || '/missing.png'"
                    :alt="t('project_image')"
                    style="
                    width: 64px;
                    height: 64px;
                    object-fit: contain;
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
          <div class="modal-dialog modal-lg">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="createProjectModalLabel" class="modal-title">{{ t('new_project') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  :aria-label="t('close')"
                />
              </div>
              <div class="modal-body">
                <!-- Toggle para elegir tipo de creación -->
                <div class="mb-4">
                  <div class="btn-group w-100" role="group">
                    <input
                      id="manualCreation"
                      v-model="creationType"
                      type="radio"
                      class="btn-check"
                      name="creationType"
                      value="manual"
                      autocomplete="off"
                    >
                    <label class="btn btn-outline-primary" for="manualCreation">
                      {{ t('create_manual_project') }}
                    </label>

                    <input
                      id="asanaCreation"
                      v-model="creationType"
                      type="radio"
                      class="btn-check"
                      name="creationType"
                      value="asana"
                      autocomplete="off"
                    >
                    <label class="btn btn-outline-primary" for="asanaCreation">
                      {{ t('create_from_asana') }}
                    </label>
                  </div>
                </div>

                <!-- Formulario manual -->
                <form v-if="creationType === 'manual'" @submit.prevent="saveNewProject">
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
                      t('project_photo') || 'Foto del proyecto'
                    }}</label>
                    <div class="d-flex align-items-center gap-3">
                      <img 
                        v-if="newProjectPhotoPreview" 
                        :src="newProjectPhotoPreview" 
                        :alt="t('project_image')"
                        class="project-photo-preview"
                      >
                      <span v-else class="project-photo-placeholder">
                        <i class="bi bi-image" />
                      </span>
                      <div class="flex-grow-1">
                        <input 
                          ref="newProjectPhotoInput"
                          type="file"
                          class="form-control"
                          accept="image/*"
                          @change="handleNewProjectPhotoChange"
                        >
                      </div>
                    </div>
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
                  <div class="mb-3">
                    <label for="projectTeam" class="form-label">{{ t('team') }}</label>
                    <div v-if="teamsMode === 'OFF'" class="alert alert-warning">
                      <small>{{ t('teams_mode_off') }}</small>
                    </div>
                    <select
                      v-else
                      id="projectTeam"
                      v-model="selectedAsanaTeam"
                      class="form-select"
                      @change="onTeamSelect"
                    >
                      <option value="">{{ t('select_team_placeholder') }}</option>
                      <option
                        v-for="team in availableAsanaTeams"
                        :key="team.gid"
                        :value="team"
                      >
                        {{ team.name }}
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

                <!-- Formulario desde Asana -->
                <form v-if="creationType === 'asana'" @submit.prevent="saveNewProjectFromAsana">
                  <div class="mb-3">
                    <label for="asanaProjectSelect" class="form-label">{{
                      t('select_asana_project')
                    }}</label>
                    <div
                      v-if="isLoadingAsanaProjects"
                      class="d-flex align-items-center justify-content-center p-3"
                    >
                      <span class="spinner-border spinner-border-sm me-2" role="status" />
                      {{ t('loading_asana_projects') }}
                    </div>
                    <select
                      v-else
                      id="asanaProjectSelect"
                      v-model="selectedAsanaProject"
                      class="form-select"
                      required
                      @change="onAsanaProjectSelect"
                    >
                      <option value="">{{ t('select_asana_project_placeholder') }}</option>
                      <option
                        v-for="project in availableAsanaProjects"
                        :key="project.gid"
                        :value="project"
                        :disabled="isProjectAlreadyRegistered(project.gid)"
                      >
                        {{ project.name }}
                        <span v-if="isProjectAlreadyRegistered(project.gid)" class="text-muted">
                          ({{ t('project_already_registered') }})
                        </span>
                      </option>
                    </select>
                    <div
                      v-if="availableAsanaProjects.length === 0 && !isLoadingAsanaProjects"
                      class="text-muted mt-2"
                    >
                      {{ t('no_asana_projects_available') }}
                    </div>
                  </div>

                  <div v-if="selectedAsanaProject" class="alert alert-info">
                    <h6>{{ t('asana_project_selected') }}</h6>
                    <div class="mb-2">
                      <strong>{{ t('asana_project_name') }}:</strong>
                      {{ selectedAsanaProject.name }}
                    </div>
                    <div v-if="selectedAsanaProject.notes">
                      <strong>{{ t('asana_project_objectives') }}:</strong>
                      <p class="mb-0 mt-1">{{ selectedAsanaProject.notes }}</p>
                    </div>
                  </div>

                  <div class="mb-3">
                    <label for="asanaProjectName" class="form-label">{{ t('project_name') }}</label>
                    <input
                      id="asanaProjectName"
                      v-model="newProject.name"
                      type="text"
                      class="form-control"
                      required
                      readonly
                    >
                  </div>
                  <div class="mb-3">
                    <label for="asanaProjectDescription" class="form-label">{{
                      t('description')
                    }}</label>
                    <textarea
                      id="asanaProjectDescription"
                      v-model="newProject.description"
                      class="form-control"
                      rows="3"
                      required
                      readonly
                    />
                  </div>
                  <div class="mb-3">
                    <label for="asanaProjectPhoto" class="form-label">{{
                      t('project_photo_url')
                    }}</label>
                    <input
                      id="asanaProjectPhoto"
                      v-model="newProject.photo"
                      type="url"
                      class="form-control"
                    >
                  </div>
                  <div class="mb-3">
                    <label for="asanaProjectStatus" class="form-label">{{
                      t('project_status')
                    }}</label>
                    <select
                      id="asanaProjectStatus"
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
                    <label for="asanaProjectPerson" class="form-label">{{
                      t('project_manager')
                    }}</label>
                    <select
                      id="asanaProjectPerson"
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
                    <label for="asanaProjectCategory" class="form-label">{{ t('category') }}</label>
                    <select
                      id="asanaProjectCategory"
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
                  <div class="mb-3">
                    <label for="asanaProjectTeam" class="form-label">{{ t('team') }}</label>
                    <div v-if="teamsMode === 'OFF'" class="alert alert-warning">
                      <small>{{ t('teams_mode_off') }}</small>
                    </div>
                    <select
                      v-else
                      id="asanaProjectTeam"
                      v-model="selectedAsanaTeam"
                      class="form-select"
                      @change="onTeamSelect"
                    >
                      <option value="">{{ t('select_team_placeholder') }}</option>
                      <option
                        v-for="team in availableAsanaTeams"
                        :key="team.gid"
                        :value="team"
                      >
                        {{ team.name }}
                      </option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    class="btn btn-primary"
                    :disabled="isCreating || !selectedAsanaProject"
                  >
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
                  :aria-label="t('close')"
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
                      t('project_photo') || 'Foto del proyecto'
                    }}</label>
                    <div class="d-flex align-items-center gap-3">
                      <img 
                        v-if="editProjectPhotoPreview" 
                        :src="editProjectPhotoPreview" 
                        :alt="t('project_image')"
                        class="project-photo-preview"
                      >
                      <span v-else class="project-photo-placeholder">
                        <i class="bi bi-image" />
                      </span>
                      <div class="flex-grow-1">
                        <input 
                          ref="editProjectPhotoInput"
                          type="file"
                          class="form-control"
                          accept="image/*"
                          @change="handleEditProjectPhotoChange"
                        >
                      </div>
                    </div>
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
                  :aria-label="t('close')"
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
import type { AsanaProject } from '@/src/features/projects/infrastructure/repositories/get-asana-projects.repository'
import type { AsanaTeam } from '@/src/features/projects/infrastructure/repositories/get-asana-teams.repository'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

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

// Variables para la creación de proyectos
const creationType = ref<'manual' | 'asana'>('manual')
const newProject = ref<
  Omit<ProjectEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'code'> & {
    projectGid?: string;
    teamGid?: string;
  }
>({ name: '', description: '', status: 'analysis', photo: '', personId: 0, categoryId: 0 })

// Variables para proyectos de Asana
const availableAsanaProjects = ref<AsanaProject[]>([])
const selectedAsanaProject = ref<AsanaProject | null>(null)
const isLoadingAsanaProjects = ref(false)

// Variables para teams de Asana
const availableAsanaTeams = ref<AsanaTeam[]>([])
const selectedAsanaTeam = ref<AsanaTeam | null>(null)
const isLoadingAsanaTeams = ref(false)
const teamsMode = ref<'ON' | 'OFF'>('OFF')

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

// Variables para manejo de fotos de proyecto
const newProjectPhotoPreview = ref<string | null>(null)
const editProjectPhotoPreview = ref<string | null>(null)
const newProjectPhotoFile = ref<File | null>(null)
const editProjectPhotoFile = ref<File | null>(null)
const newProjectPhotoInput = ref<HTMLInputElement | null>(null)
const editProjectPhotoInput = ref<HTMLInputElement | null>(null)
const isUploadingProjectPhoto = ref(false)

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null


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

const fetchAsanaProjects = async (): Promise<void> => {
  try {
    isLoadingAsanaProjects.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    if (!workspaceIdNumber) {
      showToast(t('select_workspace_first'), 'bg-warning')
      return
    }
    const response = await controller.getAsanaProjects(workspaceIdNumber)
    availableAsanaProjects.value = response.projects
  } catch (error) {
    console.error('Error loading Asana projects:', error)
    showToast(t('error_loading_asana_projects'), 'bg-danger')
  } finally {
    isLoadingAsanaProjects.value = false
  }
}

const fetchAsanaTeams = async (): Promise<void> => {
  try {
    isLoadingAsanaTeams.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    if (!workspaceIdNumber) {
      showToast(t('select_workspace_first'), 'bg-warning')
      return
    }
    const response = await controller.getAsanaTeams(workspaceIdNumber)
    availableAsanaTeams.value = response.teams
    teamsMode.value = 'ON'
  } catch (error) {
    console.error('Error loading Asana teams:', error)
    showToast(t('error_loading_asana_teams'), 'bg-warning')
    teamsMode.value = 'OFF'
  } finally {
    if (teamsMode.value === 'OFF') {
      showToast(t('teams_mode_off'), 'bg-warning')
    }
    isLoadingAsanaTeams.value = false
  }
}

const isProjectAlreadyRegistered = (gid: string): boolean => {
  return projects.value.some((project) => project.projectGid === gid)
}

const onAsanaProjectSelect = (): void => {
  if (selectedAsanaProject.value) {
    newProject.value.name = selectedAsanaProject.value.name
    newProject.value.description = selectedAsanaProject.value.notes || ''
    newProject.value.projectGid = selectedAsanaProject.value.gid
  }
}

const onTeamSelect = (): void => {
  if (selectedAsanaTeam.value) {
    newProject.value.teamGid = selectedAsanaTeam.value.gid
  } else {
    newProject.value.teamGid = undefined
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
  creationType.value = 'manual'
  newProject.value = {
    name: '',
    description: '',
    status: 'analysis',
    photo: '',
    personId: 0,
    categoryId: 0
  }
  selectedAsanaProject.value = null
  selectedAsanaTeam.value = null
  if (createProjectModal) {
    createProjectModal.show()
  }
}

const saveNewProject = async (): Promise<void> => {
  try {
    isCreating.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    
    // Crear proyecto sin foto primero
    const projectData = {
      ...newProject.value,
      photo: '', // No incluir foto en la creación inicial
      teamGid: selectedAsanaTeam.value?.gid || undefined
    }
    
    const createdProject = await controller.createProject(projectData, workspaceIdNumber)
    
    // Si hay foto seleccionada, subirla
    if (newProjectPhotoFile.value && createdProject.id) {
      const photoUrl = await uploadProjectPhoto(createdProject.id, newProjectPhotoFile.value)
      if (photoUrl) {
        // Actualizar el proyecto con la URL de la foto
        await controller.updateProject(createdProject.id, { photo: photoUrl }, workspaceIdNumber)
      }
    }
    
    if (createProjectModal) {
      createProjectModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchProjects()
    
    // Limpiar variables de foto
    newProjectPhotoFile.value = null
    newProjectPhotoPreview.value = null
    if (newProjectPhotoInput.value) {
      newProjectPhotoInput.value.value = ''
    }
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 400 || apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
  } finally {
    isCreating.value = false
  }
}

const saveNewProjectFromAsana = async (): Promise<void> => {
  try {
    isCreating.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    // Asegurar que el projectGid y teamGid estén incluidos
    const projectData = {
      ...newProject.value,
      projectGid: selectedAsanaProject.value?.gid,
      teamGid: selectedAsanaTeam.value?.gid || undefined
    }
    await controller.createProject(projectData, workspaceIdNumber)
    if (createProjectModal) {
      createProjectModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchProjects()
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 400 || apiError.response?.status === 422) {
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
  editProjectPhotoPreview.value = project.photo || null
  editProjectPhotoFile.value = null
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
      
      // Si hay foto nueva seleccionada, subirla primero
      let photoUrl = editedProject.value.photo
      if (editProjectPhotoFile.value) {
        photoUrl = await uploadProjectPhoto(editedProject.value.id, editProjectPhotoFile.value)
      }
      
      const dataToUpdate = {
        description: editedProject.value.description,
        status: editedProject.value.status,
        photo: photoUrl || editedProject.value.photo
      }
      
      await controller.updateProject(editedProject.value.id, dataToUpdate, workspaceIdNumber)
      
      if (editProjectModal) {
        editProjectModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchProjects()
      
      // Limpiar variables de foto
      editProjectPhotoFile.value = null
      editProjectPhotoPreview.value = null
      if (editProjectPhotoInput.value) {
        editProjectPhotoInput.value.value = ''
      }
    }
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 400 || apiError.response?.status === 422) {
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
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else if (apiError.response?.status === 404) {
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
    // Elimina todas las clases de color previas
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
  fetchAsanaTeams() // Inicializar teams de Asana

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

  // Inicializar toast correctamente usando el ref
  if (liveToast.value) {
    toastInstance = new Toast(liveToast.value)
  }
})

// Observar cambios en la búsqueda para recargar proyectos
watch(search, () => {
  onSearch()
})

// Observar cambios en el tipo de creación para cargar proyectos de Asana
watch(creationType, (newType) => {
  if (newType === 'asana') {
    fetchAsanaProjects()
  }
})

// Funciones para manejo de fotos de proyecto
const handleNewProjectPhotoChange = (event: Event): void => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    newProjectPhotoFile.value = target.files[0]
    const reader = new FileReader()
    reader.onload = (e): void => {
      newProjectPhotoPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(target.files[0])
  }
}

const handleEditProjectPhotoChange = (event: Event): void => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    editProjectPhotoFile.value = target.files[0]
    const reader = new FileReader()
    reader.onload = (e): void => {
      editProjectPhotoPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(target.files[0])
  }
}

const uploadProjectPhoto = async (projectId: number, photoFile: File): Promise<string | null> => {
  if (!photoFile) return null
  
  isUploadingProjectPhoto.value = true
  try {
    const formData = new FormData()
    formData.append('photo', photoFile)
    formData.append('projectId', projectId.toString())
    
    const projectsApi = createAxiosInstance('projects')
    const response = await projectsApi.post('/photo', formData, {
      headers: {
        contentType: 'multipart/form-data'
      }
    })
    
    return response.data.photo || null
  } catch {
    showToast(t('photo_upload_error') || 'Error al subir la foto', 'bg-danger')
    return null
  } finally {
    isUploadingProjectPhoto.value = false
  }
}
</script>

<style lang="scss" scoped>
@import './projects-page.style.scss';

.project-photo-preview {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  border: 2px solid var(--border-color);
}

.project-photo-placeholder {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  color: #666;
  font-size: 1.5rem;
  border-radius: 8px;
  border: 2px solid var(--border-color);
}
</style>
