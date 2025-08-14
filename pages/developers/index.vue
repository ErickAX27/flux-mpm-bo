<template>
  <div>
    <NuxtLayout>
      <Navbar @logout="handleLogout" />
      <div class="dashboard-wrapper container">
        <!-- Tarjeta de encabezado -->
        <div class="header-card">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h2>{{ t('developers') }}</h2>
            <button class="btn btn-primary" @click="openCreateModal">
              {{ t('new_developer') }}
            </button>
          </div>
          <div class="d-flex align-items-center" style="max-width: 400px">
            <input
              v-model="search"
              type="text"
              class="form-control me-2"
              :placeholder="t('search_developer_placeholder')"
              @keyup.enter="onSearch"
            >
            <button class="btn btn-primary" @click="onSearch">
              <i class="bi bi-search" />
            </button>
          </div>
        </div>

        <!-- Contenedor de tarjetas de desarrolladores -->
        <div class="cards-container">
          <div class="row g-2">
            <div
              v-for="dev in filteredAndSortedDevelopers"
              :key="dev.id"
              class="col-12 col-sm-6 col-lg-4 d-flex"
            >
              <div class="card h-100 w-100">
                <div class="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 class="card-title">{{ getPersonName(dev.personId) }}</h5>
                    <p class="card-text mb-1">{{ t('gitlab_id') }}: {{ dev.gitlabId }}</p>
                    <p class="card-text mb-1">
                      {{ t('development_category') }}:
                      {{ getDevelopmentCategoryName(dev.developmentCategoryId) }}
                    </p>
                    <p class="card-text mb-1">
                      <small class="text-secondary">{{ t('created_at') }}:
                        {{
                          dev.createdAt ? new Date(dev.createdAt).toLocaleDateString() : 'N/A'
                        }}</small>
                    </p>
                    <p class="card-text">
                      <small class="text-secondary">{{ t('updated_at') }}:
                        {{
                          dev.updatedAt ? new Date(dev.updatedAt).toLocaleDateString() : 'N/A'
                        }}</small>
                    </p>
                  </div>
                  <div class="d-flex flex-column gap-2 mt-3">
                    <!-- Botones principales -->
                    <div class="d-flex gap-2">
                      <button
                        class="btn btn-outline-secondary btn-sm flex-fill"
                        @click="openEditModal(dev)"
                      >
                        <i class="bi bi-pencil" />
                      </button>
                      <button
                        class="btn btn-outline-danger btn-sm flex-fill"
                        @click="openDeleteModal(dev)"
                      >
                        <i class="bi bi-trash" />
                      </button>
                    </div>
                    
                    <!-- Botones de integración -->
                    <div class="d-flex gap-2">
                      <!-- Botón de Asana -->
                      <button
                        v-if="dev.asanaAccountGid"
                        class="btn btn-outline-warning btn-sm flex-fill"
                        @click="unsyncDeveloper(dev.id)"
                      >
                        <i class="bi bi-box-arrow-right" />
                        <span class="d-none d-sm-inline">{{ t('unlink_asana_account') }}</span>
                        <span class="d-sm-none">{{ t('unlink') }}</span>
                      </button>
                      <button
                        v-else
                        class="btn btn-outline-primary btn-sm flex-fill"
                        :disabled="isVerifyingEmail || isGettingAsanaAccount"
                        @click="handleAsanaButton(dev)"
                      >
                        <i class="bi bi-link" />
                        <span class="d-none d-sm-inline">{{ t('link_asana') }}</span>
                        <span class="d-sm-none">{{ t('asana') }}</span>
                      </button>
                      
                      <!-- Botón de GitLab -->
                      <button
                        class="btn btn-outline-info btn-sm flex-fill"
                        :disabled="isLinkingGitLab === dev.id"
                        @click="handleGitLabButton(dev)"
                      >
                        <span v-if="isLinkingGitLab === dev.id" class="spinner-border spinner-border-sm me-1" />
                        <i class="bi bi-gitlab" />
                        <span class="d-none d-sm-inline">
                          {{ dev.gitlabUserId ? t('update_gitlab_link') : t('link_with_gitlab') }}
                        </span>
                        <span class="d-sm-none">
                          {{ dev.gitlabUserId ? t('update') : t('gitlab') }}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Create Developer Modal -->
        <div
          id="create-developer-modal"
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
                <button
                  type="button"
                  class="btn-close"
                  aria-label="Close"
                  @click="handleCloseCreateDeveloperModal"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveNewDeveloper">
                  <div class="mb-3">
                    <label class="form-label">{{ t('person') }}</label>
                    <div v-if="!createdPerson">
                      <div class="dropdown">
                        <button
                          type="button"
                          class="btn btn-primary dropdown-toggle w-100"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                          data-bs-auto-close="outside"
                        >
                          {{ t('create_person') }}
                        </button>
                        <form
                          class="dropdown-menu p-4 w-100"
                          style="min-width: 350px"
                          @submit.prevent="handleCreatePerson"
                        >
                          <div class="mb-3">
                            <label class="form-label">{{ t('first_name') }}</label>
                            <input
                              v-model="personForm.firstName"
                              type="text"
                              class="form-control"
                              required
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">{{ t('last_name') }}</label>
                            <input
                              v-model="personForm.lastName"
                              type="text"
                              class="form-control"
                              required
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">{{ t('second_last_name') }}</label>
                            <input
                              v-model="personForm.secondLastName"
                              type="text"
                              class="form-control"
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">CURP</label>
                            <input
                              v-model="personForm.curp"
                              type="text"
                              class="form-control"
                              maxlength="18"
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">RFC</label>
                            <input
                              v-model="personForm.rfc"
                              type="text"
                              class="form-control"
                              maxlength="13"
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">{{ t('phone') }}</label>
                            <input
                              v-model="personForm.phone"
                              type="text"
                              class="form-control"
                              maxlength="10"
                              required
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">{{ t('personal_email') }}</label>
                            <input
                              v-model="personForm.personalEmail"
                              type="email"
                              class="form-control"
                              required
                            >
                          </div>
                          <div class="mb-3">
                            <label class="form-label">{{ t('birth_date') }}</label>
                            <input
                              v-model="personForm.birthdate"
                              type="date"
                              class="form-control"
                              required
                              :max="maxBirthdate"
                            >
                          </div>
                          <button
                            type="submit"
                            class="btn btn-success w-100"
                            :disabled="isCreatingPerson"
                          >
                            <span
                              v-if="isCreatingPerson"
                              class="spinner-border spinner-border-sm me-2"
                              role="status"
                            />
                            {{ isCreatingPerson ? t('saving') : t('create_person') }}
                          </button>
                        </form>
                      </div>
                    </div>
                    <div v-else class="alert alert-success d-flex align-items-center gap-2">
                      <i class="bi bi-person-check-fill" />
                      <span>{{ createdPerson.firstName }} {{ createdPerson.lastName }}
                        {{ createdPerson.secondLastName }}</span>
                    </div>
                  </div>
                  <div v-if="createdPerson">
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
                    <button type="submit" class="btn btn-primary w-100" :disabled="isCreating">
                      <span
                        v-if="isCreating"
                        class="spinner-border spinner-border-sm me-2"
                        role="status"
                      />
                      {{ isCreating ? t('saving') : t('save') }}
                    </button>
                  </div>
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
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveEditedDeveloper">
                  <div class="mb-3">
                    <label for="editGitlabId" class="form-label">{{ t('gitlab_id') }}</label>
                    <input
                      id="editGitlabId"
                      v-model="editedDeveloper.gitlabId"
                      type="text"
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
                  <div class="d-flex gap-2 mb-3">
                    <button type="submit" class="btn btn-primary flex-fill" :disabled="isUpdating">
                      <span
                        v-if="isUpdating"
                        class="spinner-border spinner-border-sm me-2"
                        role="status"
                      >
                        <span class="visually-hidden">Loading...</span>
                      </span>
                      {{ isUpdating ? t('saving') : t('save_changes') }}
                    </button>
                    <button type="button" class="btn btn-outline-secondary flex-fill" @click="openEditPersonModal">
                      <i class="bi bi-person-lines-fill" /> {{ t('edit_personal_info') }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal para editar información personal del desarrollador -->
        <div
          id="editPersonModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="editPersonModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="editPersonModalLabel" class="modal-title">{{ t('edit_personal_info') }}</h5>
                <button type="button" class="btn-close" @click="closeEditPersonModal" />
              </div>
              <div class="modal-body">
                <form @submit.prevent="saveEditedPerson">
                  <div class="mb-2">
                    <label class="form-label">{{ t('first_name') }}</label>
                    <input
                      v-model="editPersonForm.firstName"
                      type="text"
                      class="form-control"
                      required
                    >
                  </div>
                  <div class="mb-2">
                    <label class="form-label">{{ t('last_name') }}</label>
                    <input
                      v-model="editPersonForm.lastName"
                      type="text"
                      class="form-control"
                      required
                    >
                  </div>
                  <div class="mb-2">
                    <label class="form-label">{{ t('second_last_name') }}</label>
                    <input
                      v-model="editPersonForm.secondLastName"
                      type="text"
                      class="form-control"
                    >
                  </div>
                  <div class="mb-2">
                    <label class="form-label">CURP</label>
                    <input
                      v-model="editPersonForm.curp"
                      type="text"
                      class="form-control"
                      maxlength="18"
                    >
                  </div>
                  <div class="mb-2">
                    <label class="form-label">RFC</label>
                    <input
                      v-model="editPersonForm.rfc"
                      type="text"
                      class="form-control"
                      maxlength="13"
                    >
                  </div>
                  <div class="mb-2">
                    <label class="form-label">{{ t('phone') }}</label>
                    <input
                      v-model="editPersonForm.phone"
                      type="text"
                      class="form-control"
                      maxlength="10"
                      required
                    >
                  </div>
                  <div class="mb-2">
                    <label class="form-label">{{ t('personal_email') }}</label>
                    <input
                      v-model="editPersonForm.personalEmail"
                      type="email"
                      class="form-control"
                      required
                    >
                  </div>
                  <!-- El campo de fecha de nacimiento se elimina del modal de edición -->
                  <button class="btn btn-primary w-100" :disabled="isEditingPerson">
                    <span v-if="isEditingPerson" class="spinner-border spinner-border-sm me-2" role="status" />
                    {{ isEditingPerson ? t('saving') : t('save_changes') }}
                  </button>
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
                  >
                    <span class="visually-hidden">Loading...</span>
                  </span>
                  {{ isDeleting ? t('deleting') : t('delete') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Asana Account Modal -->
        <div
          id="asanaAccountModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="asanaAccountModalLabel"
          aria-hidden="true"
          @hidden="clearAsanaModalState"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="asanaAccountModalLabel" class="modal-title">
                  {{ t('asana_account') }}
                </h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <div v-if="isLoadingWorkspaceUsers">
                  <div class="d-flex align-items-center justify-content-center">
                    <span class="spinner-border spinner-border-sm me-2" role="status" />
                    {{ t('loading') }}
                  </div>
                </div>
                <div v-else>
                  <label class="form-label">{{ t('select_asana_user') }}</label>
                  <select v-model="selectedAsanaUserGid" class="form-select mb-3">
                    <option value="" disabled>{{ t('select_asana_user_placeholder') }}</option>
                    <option v-for="user in asanaWorkspaceUsers" :key="user.gid" :value="user.gid">
                      {{ user.name }} ({{ user.gid }})
                    </option>
                  </select>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                  {{ t('close') }}
                </button>
                <button
                  type="button"
                  class="btn btn-primary"
                  :disabled="!selectedAsanaUserGid || isAssigningGid"
                  @click="assignAsanaGid"
                >
                  <span
                    v-if="isAssigningGid"
                    class="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  {{ isAssigningGid ? t('saving') : t('link_asana_account') }}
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
import { ref, onMounted, computed } from 'vue'
import { DevelopersPageController } from './developers-page.controller'
import { Modal, Toast } from 'bootstrap'
import { useI18n } from 'vue-i18n'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { useRouter } from 'vue-router'
import type { DeveloperEntity } from '@/src/features/developers/domain/entities/developer.entity'
import type { Person } from '@/src/features/auth/infrastructure/repositories/person.repository'
import type { DevelopmentCategoryEntity } from '@/src/features/developers/domain/entities/development-category.entity'
import { PersonRepository } from '@/src/features/auth/infrastructure/repositories/person.repository'
import { format } from 'date-fns'

const { t } = useI18n()
const router = useRouter()

const controller = new DevelopersPageController()
const logoutController = new LogoutController()

const developers = ref<DeveloperEntity[]>([])
const search = ref('')

const people = ref<Person[]>([])
const developmentCategories = ref<DevelopmentCategoryEntity[]>([])

const newDeveloper = ref<Omit<DeveloperEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>>({
  personId: 0,
  asanaId: '',
  gitlabId: '',
  developmentCategoryId: null,
  gitlabUserId: 0,
  gitlabAvatar: ''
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

// Estados de carga para los botones
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)

// Estados para Asana
const isVerifyingEmail = ref(false)
const isGettingAsanaAccount = ref(false)
const selectedDeveloperForAsana = ref<DeveloperEntity | null>(null)
const emailVerificationResult = ref<{ exists: boolean; message: string } | null>(null)
let asanaAccountModal: Modal | null = null

// Estados para GitLab
const isLinkingGitLab = ref<number | null>(null)

const personRepository = new PersonRepository()

// Estado para el formulario de persona
const personForm = ref({
  firstName: '',
  lastName: '',
  secondLastName: '',
  curp: '',
  rfc: '',
  phone: '',
  personalEmail: '',
  birthdate: ''
})
const isCreatingPerson = ref(false)
const createdPerson = ref<Person | null>(null)

const asanaWorkspaceUsers = ref<{ gid: string; name: string; resourceType: string }[]>([])
const selectedAsanaUserGid = ref<string>('')
const isLoadingWorkspaceUsers = ref(false)
const isAssigningGid = ref(false)

const fetchAsanaWorkspaceUsers = async (): Promise<void> => {
  try {
    isLoadingWorkspaceUsers.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    if (!workspaceIdNumber) throw new Error('No workspace seleccionado')
    const res = await controller.getAsanaWorkspaceUsersByWorkspaceId(workspaceIdNumber)
    asanaWorkspaceUsers.value = res.users
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : t('error_loading_asana_users')
    showToast(errorMessage, 'bg-danger')
  } finally {
    isLoadingWorkspaceUsers.value = false
  }
}

const assignAsanaGid = async (): Promise<void> => {
  if (!selectedDeveloperForAsana.value || !selectedAsanaUserGid.value) return
  try {
    isAssigningGid.value = true
    await controller.assignAsanaGid(selectedDeveloperForAsana.value.id, selectedAsanaUserGid.value)
    if (asanaAccountModal) asanaAccountModal.hide()
    await fetchDevelopers()
    showToast(t('asana_account_linked_success'), 'bg-success')
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : t('error_assigning_asana_gid')
    showToast(errorMessage, 'bg-danger')
  } finally {
    isAssigningGid.value = false
  }
}

const handleAsanaButton = async (dev: DeveloperEntity): Promise<void> => {
  selectedDeveloperForAsana.value = dev
  emailVerificationResult.value = null
  asanaWorkspaceUsers.value = []
  selectedAsanaUserGid.value = ''
  if (dev.asanaAccountGid) {
    showToast(t('asana_account_already_linked'), 'bg-success')
    return
  }
  try {
    await fetchAsanaWorkspaceUsers()
    if (asanaAccountModal) asanaAccountModal.show()
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : t('error_loading_asana_users')
    showToast(errorMessage, 'bg-danger')
  }
}

const clearAsanaModalState = (): void => {
  selectedDeveloperForAsana.value = null
  emailVerificationResult.value = null
  asanaWorkspaceUsers.value = []
  selectedAsanaUserGid.value = ''
  isVerifyingEmail.value = false
  isGettingAsanaAccount.value = false
  isLoadingWorkspaceUsers.value = false
  isAssigningGid.value = false
}

const handleGitLabButton = async (dev: DeveloperEntity): Promise<void> => {
  try {
    isLinkingGitLab.value = dev.id
    await controller.linkDeveloperWithGitLab(dev.id)
    await fetchDevelopers()
    showToast(
      dev.gitlabUserId 
        ? t('gitlab_link_updated_success') 
        : t('gitlab_link_created_success'), 
      'bg-success'
    )
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : t('error_linking_gitlab')
    showToast(errorMessage, 'bg-danger')
  } finally {
    isLinkingGitLab.value = null
  }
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

const handleLogout = async (): Promise<void> => {
  try {
    await logoutController.logout()
    router.push('/login')
  } catch (error) {
    console.error('Error during logout:', error)
    // Manejar error silenciosamente
  }
}

const handleCreatePerson = async (): Promise<void> => {
  try {
    isCreatingPerson.value = true
    // Validación básica frontend (puedes mejorarla si quieres)
    if (
      !personForm.value.firstName ||
      !personForm.value.lastName ||
      !personForm.value.phone ||
      !personForm.value.personalEmail ||
      !personForm.value.birthdate
    ) {
      showToast(t('person_form_required'), 'bg-danger')
      return
    }
    // Llamar al repositorio para crear persona
    const person = await personRepository.createPerson({
      firstName: personForm.value.firstName,
      lastName: personForm.value.lastName,
      secondLastName: personForm.value.secondLastName || null,
      curp: personForm.value.curp || null,
      rfc: personForm.value.rfc || null,
      phone: personForm.value.phone,
      personalEmail: personForm.value.personalEmail,
      birthdate: personForm.value.birthdate
    })
    createdPerson.value = person
    newDeveloper.value.personId = person.id
    showToast(t('person_created_success'), 'bg-success')
  } catch (error: unknown) {
    showToast(t('operation_failed'), 'bg-danger')
    console.error('Error creating person:', error)
  } finally {
    isCreatingPerson.value = false
  }
}

const fetchDevelopers = async (): Promise<void> => {
  const workspaceId = localStorage.getItem('selectedWorkspaceId')
  const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
  if (!workspaceIdNumber) {
    showToast(t('select_workspace_first'), 'bg-warning')
    return
  }
  try {
    const res = await controller.getDevelopers(1, 1000, search.value, workspaceIdNumber)
    developers.value = res.data
  } catch (error) {
    console.error('Error loading developers:', error)
    showToast(t('error_loading_developers'), 'bg-danger')
  }
}

const fetchPeople = async (): Promise<void> => {
  try {
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    people.value = await controller.getPeople(workspaceIdNumber)
  } catch (error) {
    console.error('Error loading people:', error)
    showToast(t('error_loading_people'), 'bg-danger')
  }
}

const fetchDevelopmentCategories = async (): Promise<void> => {
  try {
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    const res = await controller.getDevelopmentCategories(workspaceIdNumber)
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

const onSearch = (): void => {
  fetchDevelopers()
}

const filteredAndSortedDevelopers = computed(() => {
  if (!search.value.trim()) return developers.value
  const term = search.value.toLowerCase()
  return [
    ...developers.value.filter((d) => getPersonName(d.personId).toLowerCase().includes(term)),
    ...developers.value.filter((d) => !getPersonName(d.personId).toLowerCase().includes(term))
  ]
})

const openCreateModal = (): void => {
  // Limpiar el formulario de persona y el estado
  personForm.value = {
    firstName: '',
    lastName: '',
    secondLastName: '',
    curp: '',
    rfc: '',
    phone: '',
    personalEmail: '',
    birthdate: ''
  }
  createdPerson.value = null
  newDeveloper.value = { personId: 0, asanaId: '', gitlabId: '', developmentCategoryId: null, gitlabUserId: 0, gitlabAvatar: '' }
  if (createDeveloperModal) {
    createDeveloperModal.show()
  }
}

const handleCloseCreateDeveloperModal = async (): Promise<void> => {
  if (createdPerson.value) {
    try {
      await personRepository.deletePerson(createdPerson.value.id)
      showToast(t('person_deleted_success'), 'bg-success')
    } catch {
      showToast(t('person_delete_failed'), 'bg-danger')
    }
    createdPerson.value = null
  }
  if (createDeveloperModal) createDeveloperModal.hide()
}

const saveNewDeveloper = async (): Promise<void> => {
  try {
    isCreating.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    const dataToCreate = {
      personId: newDeveloper.value.personId,
      asanaId: newDeveloper.value.asanaId,
      gitlabId: newDeveloper.value.gitlabId,
      developmentCategoryId: newDeveloper.value.developmentCategoryId,
      gitlabUserId: newDeveloper.value.gitlabUserId,
      gitlabAvatar: newDeveloper.value.gitlabAvatar
    }
    await controller.createDeveloper(dataToCreate, workspaceIdNumber)
    if (createDeveloperModal) {
      createDeveloperModal.hide()
    }
    createdPerson.value = null
    showToast(t('operation_successful'), 'bg-success')
    fetchDevelopers()
    await fetchPeople()
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
    console.error('Error creating developer:', error)
  } finally {
    isCreating.value = false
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
      isUpdating.value = true
      const workspaceId = localStorage.getItem('selectedWorkspaceId')
      const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
      const dataToSendToBackend = {
        asanaId: editedDeveloper.value.asanaId,
        gitlabId: editedDeveloper.value.gitlabId,
        developmentCategoryId: editedDeveloper.value.developmentCategoryId,
        gitlabUserId: editedDeveloper.value.gitlabUserId,
        gitlabAvatar: editedDeveloper.value.gitlabAvatar
      }
      await controller.updateDeveloper(
        editedDeveloper.value.id,
        dataToSendToBackend as Partial<DeveloperEntity>,
        workspaceIdNumber
      )
      if (editDeveloperModal) {
        editDeveloperModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchDevelopers()
    }
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
    console.error('Error updating developer:', error)
  } finally {
    isUpdating.value = false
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
      isDeleting.value = true
      await controller.deleteDeveloper(selectedDeveloperToDelete.value.id)
      if (deleteDeveloperModal) {
        deleteDeveloperModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchDevelopers()
    }
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-danger')
    }
    console.error('Error deleting developer:', error)
  } finally {
    isDeleting.value = false
  }
}

const unsyncDeveloper = async (developerId: number): Promise<void> => {
  try {
    await controller.unsyncDeveloper(developerId)
    showToast(t('asana_account_unlinked_success'), 'bg-success')
    await fetchDevelopers()
  } catch (error: unknown) {
    console.error('Error unlinking Asana account:', error)
    showToast(t('error_unlinking_asana_account'), 'bg-danger')
  }
}

// Estado y lógica para editar persona
const editPersonForm = ref({
  firstName: '',
  lastName: '',
  secondLastName: '',
  curp: '',
  rfc: '',
  phone: '',
  personalEmail: '',
  birthdate: ''
})
// Fecha máxima para nacimiento (hace 18 años)
const maxBirthdate = format(new Date(new Date().setFullYear(new Date().getFullYear() - 18)), 'yyyy-MM-dd')

const isEditingPerson = ref(false)
let editPersonModal: Modal | null = null

const openEditPersonModal = async (): Promise<void> => {
  // Cargar datos de la persona asociada al developer en edición
  if (!editedDeveloper.value.personId) return
  try {
    const person = await personRepository.getPersonById(editedDeveloper.value.personId)
    if (person) {
      editPersonForm.value = {
        firstName: person.firstName || '',
        lastName: person.lastName || '',
        secondLastName: person.secondLastName || '',
        curp: person.curp || '',
        rfc: person.rfc || '',
        phone: person.phone || '',
        personalEmail: person.personalEmail || '',
        birthdate: person.birthdate ? person.birthdate.slice(0, 10) : ''
      }
      if (editPersonModal) editPersonModal.show()
    }
  } catch (error) {
    console.error('Error loading personal info:', error)
    showToast(t('error_loading_people'), 'bg-danger')
  }
}
const closeEditPersonModal = (): void => {
  if (editPersonModal) editPersonModal.hide()
}
const saveEditedPerson = async (): Promise<void> => {
  if (!editedDeveloper.value.personId) return
  isEditingPerson.value = true
  try {
    await personRepository.updatePerson(editedDeveloper.value.personId, {
      ...editPersonForm.value
    })
    showToast(t('personal_info_update_success'), 'bg-success')
    closeEditPersonModal()
    fetchPeople()
    fetchDevelopers()
  } catch (error) {
    console.error('Error updating personal info:', error)
    showToast(t('personal_info_update_error'), 'bg-danger')
  } finally {
    isEditingPerson.value = false
  }
}

onMounted(() => {
  fetchDevelopers()
  fetchPeople()
  fetchDevelopmentCategories()

  // Inicializar modales
  const createModalElement = document.getElementById('create-developer-modal')
  if (createModalElement) {
    createDeveloperModal = new Modal(createModalElement, { backdrop: 'static', keyboard: false })
  }

  const editModalElement = document.getElementById('editDeveloperModal')
  if (editModalElement) {
    editDeveloperModal = new Modal(editModalElement)
  }

  const deleteModalElement = document.getElementById('deleteDeveloperModal')
  if (deleteModalElement) {
    deleteDeveloperModal = new Modal(deleteModalElement)
  }

  const asanaAccountModalElement = document.getElementById('asanaAccountModal')
  if (asanaAccountModalElement) {
    asanaAccountModal = new Modal(asanaAccountModalElement)
  }

  // Inicializar toast correctamente usando el ref
  if (liveToast.value) {
    toastInstance = new Toast(liveToast.value)
  }

  const editPersonModalElement = document.getElementById('editPersonModal')
  if (editPersonModalElement) {
    editPersonModal = new Modal(editPersonModalElement)
  }
})
</script>

<style lang="scss" scoped>
@import './developers-page.style.scss';
</style>
