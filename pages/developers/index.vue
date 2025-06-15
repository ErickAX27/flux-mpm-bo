<template>
  <div>
    <Navbar @logout="handleLogout" />
    <div class="dashboard-wrapper container">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2>{{ t('developers') }}</h2>
        <button class="btn btn-primary" @click="openCreateModal">{{ t('new_developer') }}</button>
      </div>
      <div class="mb-3">
        <input
          v-model="search"
          type="text"
          class="form-control"
          :placeholder="t('search_developer_placeholder')"
          @input="onSearch"
        >
      </div>
      <div class="row g-3">
        <div v-for="dev in developers" :key="dev.id" class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">{{ getPersonName(dev.personId) }}</h5>
              <p class="card-text mb-1">{{ t('asana_id') }}: {{ dev.asanaId }}</p>
              <p class="card-text mb-1">{{ t('gitlab_id') }}: {{ dev.gitlabId }}</p>
              <p class="card-text mb-1">
                {{ t('development_category') }}:
                {{ getDevelopmentCategoryName(dev.developmentCategoryId) }}
              </p>
              <p class="card-text mb-1">
                <small class="text-muted">{{ t('created_at') }}:
                  {{ dev.createdAt ? new Date(dev.createdAt).toLocaleDateString() : 'N/A' }}</small>
              </p>
              <p class="card-text">
                <small class="text-muted">{{ t('updated_at') }}:
                  {{ dev.updatedAt ? new Date(dev.updatedAt).toLocaleDateString() : 'N/A' }}</small>
              </p>
              <div class="d-flex justify-content-end gap-2">
                <button class="btn btn-outline-secondary btn-sm" @click="openEditModal(dev)">
                  <i class="bi bi-pencil" />
                </button>
                <button class="btn btn-outline-danger btn-sm" @click="openDeleteModal(dev)">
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

      <!-- Create Developer Modal -->
      <div
        id="createDeveloperModal"
        class="modal fade"
        tabindex="-1"
        aria-labelledby="createDeveloperModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 id="createDeveloperModalLabel" class="modal-title">
                {{ t('create_new_developer') }}
              </h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div class="modal-body">
              <form @submit.prevent="saveNewDeveloper">
                <div class="mb-3">
                  <label for="personId" class="form-label">{{ t('person') }}</label>
                  <select
                    id="personId"
                    v-model.number="newDeveloper.personId"
                    class="form-select"
                    required
                  >
                    <option v-for="person in people" :key="person.id" :value="person.id">
                      {{ person.firstName }} {{ person.lastName }} {{ person.secondLastName }}
                    </option>
                  </select>
                </div>
                <div class="mb-3">
                  <label for="asanaId" class="form-label">{{ t('asana_id') }}</label>
                  <input
                    id="asanaId"
                    v-model="newDeveloper.asanaId"
                    type="email"
                    class="form-control"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="gitlabId" class="form-label">{{ t('gitlab_id') }}</label>
                  <input
                    id="gitlabId"
                    v-model="newDeveloper.gitlabId"
                    type="email"
                    class="form-control"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="developmentCategoryId" class="form-label">{{
                    t('development_category')
                  }}</label>
                  <select
                    id="developmentCategoryId"
                    v-model.number="newDeveloper.developmentCategoryId"
                    class="form-select"
                    required
                  >
                    <option
                      v-for="category in developmentCategories"
                      :key="category.id"
                      :value="category.id"
                    >
                      {{ category.name }}
                    </option>
                  </select>
                </div>
                <button type="submit" class="btn btn-primary">{{ t('save') }}</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Edit Developer Modal -->
      <div
        id="editDeveloperModal"
        class="modal fade"
        tabindex="-1"
        aria-labelledby="editDeveloperModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 id="editDeveloperModalLabel" class="modal-title">{{ t('edit_developer') }}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div class="modal-body">
              <form @submit.prevent="saveEditedDeveloper">
                <div class="mb-3">
                  <label for="editAsanaId" class="form-label">{{ t('asana_id') }}</label>
                  <input
                    id="editAsanaId"
                    v-model="editedDeveloper.asanaId"
                    type="email"
                    class="form-control"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="editGitlabId" class="form-label">{{ t('gitlab_id') }}</label>
                  <input
                    id="editGitlabId"
                    v-model="editedDeveloper.gitlabId"
                    type="email"
                    class="form-control"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="editdevelopmentCategoryId" class="form-label">{{
                    t('development_category')
                  }}</label>
                  <select
                    id="editdevelopmentCategoryId"
                    v-model.number="editedDeveloper.developmentCategoryId"
                    class="form-select"
                    required
                  >
                    <option
                      v-for="category in developmentCategories"
                      :key="category.id"
                      :value="category.id"
                    >
                      {{ category.name }}
                    </option>
                  </select>
                </div>
                <button type="submit" class="btn btn-primary">{{ t('save_changes') }}</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Delete Developer Confirmation Modal -->
      <div
        id="deleteDeveloperModal"
        class="modal fade"
        tabindex="-1"
        aria-labelledby="deleteDeveloperModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header bg-danger text-white">
              <h5 id="deleteDeveloperModalLabel" class="modal-title">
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
              {{ t('confirm_delete_developer_part1')
              }}<span class="fw-bold">{{
                getPersonName(selectedDeveloperToDelete?.personId || 0)
              }}</span>{{ t('confirm_delete_developer_part2') }}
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
import { ref, onMounted } from 'vue'
import { DevelopersPageController } from './developers-page.controller'
import { Modal, Toast } from 'bootstrap'
import { useI18n } from 'vue-i18n'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { useRouter } from 'vue-router'
import type { DeveloperEntity } from '@/src/features/developers/domain/entities/developer.entity'
import type { Person } from '@/src/features/auth/infrastructure/repositories/person.repository'
import type { DevelopmentCategoryEntity } from '@/src/features/developers/domain/entities/development-category.entity'

const { t } = useI18n()
const router = useRouter()

const controller = new DevelopersPageController()
const logoutController = new LogoutController()

const developers = ref<DeveloperEntity[]>([])
const total = ref(0)
const page = ref(1)
const limit = ref(6)
const search = ref('')
const totalPages = ref(1)

const people = ref<Person[]>([])
const developmentCategories = ref<DevelopmentCategoryEntity[]>([])

const newDeveloper = ref<Omit<DeveloperEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>>({
  personId: 0,
  asanaId: '',
  gitlabId: '',
  developmentCategoryId: null
})
let createDeveloperModal: Modal | null = null

const editedDeveloper = ref<
  Partial<Omit<DeveloperEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>> & { id: number }
>({ id: 0, asanaId: '', gitlabId: '', developmentCategoryId: null })
let editDeveloperModal: Modal | null = null
let deleteDeveloperModal: Modal | null = null

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

const selectedDeveloperToDelete = ref<DeveloperEntity | null>(null)

const fetchDevelopers = async (): Promise<void> => {
  try {
    const res = await controller.getDevelopers(page.value, limit.value, search.value)
    developers.value = res.data
    total.value = res.total
    totalPages.value = Math.ceil(total.value / limit.value)
  } catch (error) {
    console.error('Error loading developers:', error)
    showToast(t('error_loading_developers'), 'bg-danger')
  }
}

const fetchPeople = async (): Promise<void> => {
  try {
    people.value = await controller.getPeople()
  } catch (error) {
    console.error('Error loading people:', error)
    showToast(t('error_loading_people'), 'bg-danger')
  }
}

const fetchDevelopmentCategories = async (): Promise<void> => {
  try {
    const res = await controller.getDevelopmentCategories()
    developmentCategories.value = res.data
  } catch (error) {
    console.error('Error loading development categories:', error)
    showToast(t('error_loading_categories'), 'bg-danger')
  }
}

const getPersonName = (personId: number): string => {
  const person = (people.value ?? []).find((p) => p.id === personId)
  return person ? `${person.firstName} ${person.lastName} ${person.secondLastName || ''}` : ''
}

const getDevelopmentCategoryName = (categoryId: number | null): string => {
  if (categoryId === null) {
    return ''
  }
  const category = (developmentCategories.value ?? []).find((c) => c.id === categoryId)
  return category ? category.name : ''
}

const changePage = (p: number): void => {
  if (p < 1 || p > totalPages.value) return
  page.value = p
  fetchDevelopers()
}

const onSearch = (): void => {
  page.value = 1
  fetchDevelopers()
}

const openCreateModal = (): void => {
  newDeveloper.value = { personId: 0, asanaId: '', gitlabId: '', developmentCategoryId: null }
  if (createDeveloperModal) {
    createDeveloperModal.show()
  }
}

const saveNewDeveloper = async (): Promise<void> => {
  try {
    const dataToCreate = {
      personId: newDeveloper.value.personId,
      asanaId: newDeveloper.value.asanaId,
      gitlabId: newDeveloper.value.gitlabId,
      developmentCategoryId: newDeveloper.value.developmentCategoryId
    }
    await controller.createDeveloper(dataToCreate)
    if (createDeveloperModal) {
      createDeveloperModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchDevelopers()
  } catch (error) {
    console.error('Error creating developer:', error)
    showToast(t('operation_failed'), 'bg-danger')
  }
}

const openEditModal = (dev: DeveloperEntity): void => {
  editedDeveloper.value = { ...dev }
  if (editDeveloperModal) {
    editDeveloperModal.show()
  }
}

const saveEditedDeveloper = async (): Promise<void> => {
  try {
    if (editedDeveloper.value.id) {
      const dataToSendToBackend = {
        asanaId: editedDeveloper.value.asanaId,
        gitlabId: editedDeveloper.value.gitlabId,
        developmentCategoryId: editedDeveloper.value.developmentCategoryId
      }
      await controller.updateDeveloper(
        editedDeveloper.value.id,
        dataToSendToBackend as Partial<DeveloperEntity>
      )
      if (editDeveloperModal) {
        editDeveloperModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchDevelopers()
    }
  } catch (error) {
    console.error('Error updating developer:', error)
    showToast(t('operation_failed'), 'bg-danger')
  }
}

const openDeleteModal = (dev: DeveloperEntity): void => {
  selectedDeveloperToDelete.value = dev
  if (deleteDeveloperModal) {
    deleteDeveloperModal.show()
  }
}

const confirmDelete = async (): Promise<void> => {
  try {
    if (selectedDeveloperToDelete.value) {
      await controller.deleteDeveloper(selectedDeveloperToDelete.value.id)
      if (deleteDeveloperModal) {
        deleteDeveloperModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchDevelopers()
    }
  } catch (error) {
    console.error('Error deleting developer:', error)
    showToast(t('operation_failed'), 'bg-danger')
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

onMounted(() => {
  fetchDevelopers()
  fetchPeople()
  fetchDevelopmentCategories()

  // Inicializar modales
  const createModalElement = document.getElementById('createDeveloperModal')
  if (createModalElement) {
    createDeveloperModal = new Modal(createModalElement)
  }

  const editModalElement = document.getElementById('editDeveloperModal')
  if (editModalElement) {
    editDeveloperModal = new Modal(editModalElement)
  }

  const deleteModalElement = document.getElementById('deleteDeveloperModal')
  if (deleteModalElement) {
    deleteDeveloperModal = new Modal(deleteModalElement)
  }

  // Inicializar toast
  const toastElement = document.querySelector('.toast')
  if (toastElement) {
    toastInstance = new Toast(toastElement)
  }
})
</script>

<style lang="scss" scoped>
@import './developers-page.style.scss';
</style>
