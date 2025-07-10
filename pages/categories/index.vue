<template>
  <div class="dashboard-wrapper container">
    <NuxtLayout>
      <Navbar @logout="handleLogout" />
      <!-- Tarjeta de encabezado -->
      <div class="header-card">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h2>{{ t('categories') }}</h2>
          <button class="btn btn-primary" @click="openCreateModal">{{ t('new_category') }}</button>
        </div>
        <div class="d-flex align-items-center" style="max-width: 400px">
          <input
            v-model="search"
            type="text"
            class="form-control me-2"
            :placeholder="t('search_category_placeholder')"
            @keyup.enter="onSearch"
          >
          <button class="btn btn-primary" @click="onSearch">
            <i class="bi bi-search" />
          </button>
        </div>
      </div>

      <!-- Contenedor de tarjetas de categorías -->
      <div class="cards-container">
        <div class="row g-2">
          <div
            v-for="cat in filteredAndSortedCategories"
            :key="cat.id"
            class="col-12 col-sm-6 col-lg-4 d-flex"
          >
            <div class="card h-100 w-100">
              <div class="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 class="card-title">{{ cat.categoryName }}</h5>
                  <p class="card-text mb-1">{{ t('value') }}: {{ cat.categoryValue }}</p>
                  <p class="card-text mb-1">{{ t('code') }}: {{ cat.code }}</p>
                  <p class="card-text mb-1">
                    <small class="text-secondary">{{ t('created_at') }}:
                      {{
                        cat.createdAt ? new Date(cat.createdAt).toLocaleDateString() : 'N/A'
                      }}</small>
                  </p>
                  <p class="card-text">
                    <small class="text-secondary">{{ t('updated_at') }}:
                      {{
                        cat.updatedAt ? new Date(cat.updatedAt).toLocaleDateString() : 'N/A'
                      }}</small>
                  </p>
                </div>
                <div class="d-flex justify-content-between gap-2 mt-3">
                  <button
                    class="btn btn-outline-secondary btn-sm flex-fill"
                    @click="openEditModal(cat)"
                  >
                    <i class="bi bi-pencil" />
                  </button>
                  <button
                    class="btn btn-outline-danger btn-sm flex-fill"
                    @click="openDeleteModal(cat)"
                  >
                    <i class="bi bi-trash" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Create Category Modal -->
      <div
        id="createCategoryModal"
        class="modal fade"
        tabindex="-1"
        aria-labelledby="createCategoryModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 id="createCategoryModalLabel" class="modal-title">
                {{ t('create_new_category') }}
              </h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div class="modal-body">
              <form @submit.prevent="saveNewCategory">
                <div class="mb-3">
                  <label for="categoryName" class="form-label">{{ t('category_name') }}</label>
                  <input
                    id="categoryName"
                    v-model="newCategory.categoryName"
                    type="text"
                    class="form-control"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="categoryValue" class="form-label">{{ t('category_value') }}</label>
                  <input
                    id="categoryValue"
                    v-model="newCategory.categoryValue"
                    type="text"
                    class="form-control"
                    required
                  >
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

      <!-- Edit Category Modal -->
      <div
        id="editCategoryModal"
        class="modal fade"
        tabindex="-1"
        aria-labelledby="editCategoryModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 id="editCategoryModalLabel" class="modal-title">{{ t('edit_category') }}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div class="modal-body">
              <form @submit.prevent="saveEditedCategory">
                <div class="mb-3">
                  <label for="editCategoryName" class="form-label">{{ t('category_name') }}</label>
                  <input
                    id="editCategoryName"
                    v-model="editedCategory.categoryName"
                    type="text"
                    class="form-control"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="editCategoryValue" class="form-label">{{
                    t('category_value')
                  }}</label>
                  <input
                    id="editCategoryValue"
                    v-model="editedCategory.categoryValue"
                    type="text"
                    class="form-control"
                    required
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

      <!-- Delete Category Confirmation Modal -->
      <div
        id="deleteCategoryModal"
        class="modal fade"
        tabindex="-1"
        aria-labelledby="deleteCategoryModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header bg-danger text-white">
              <h5 id="deleteCategoryModalLabel" class="modal-title">{{ t('confirm_deletion') }}</h5>
              <button
                type="button"
                class="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div class="modal-body">
              {{ t('confirm_delete_category_part1')
              }}<span class="fw-bold">{{ selectedCategoryToDelete?.categoryName }}</span>{{ t('confirm_delete_category_part2') }}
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
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { ref, onMounted, computed } from 'vue'
import { CategoriesPageController } from './categories-page.controller'
import { Modal, Toast } from 'bootstrap'
import { useI18n } from 'vue-i18n'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { useRouter } from 'vue-router'
import type { CategoryEntity } from '@/src/features/categories/domain/entities/category.entity'

const { t } = useI18n()
const router = useRouter()

const controller = new CategoriesPageController()
const logoutController = new LogoutController()

interface CategoryFormData {
  categoryName: string;
  categoryValue: string;
  code: string;
}

const categories = ref<CategoryEntity[]>([])
const search = ref('')

const newCategory = ref<CategoryFormData>({ categoryName: '', categoryValue: '', code: '' })
let createCategoryModal: Modal | null = null

const editedCategory = ref<CategoryEntity>({
  id: '',
  categoryName: '',
  categoryValue: '',
  code: '',
  deletedAt: null,
  createdAt: '',
  updatedAt: ''
})
let editCategoryModal: Modal | null = null

const selectedCategoryToDelete = ref<CategoryEntity | null>(null)
let deleteCategoryModal: Modal | null = null

// Estados de carga para los botones
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

const filteredAndSortedCategories = computed(() => {
  if (!search.value.trim()) return categories.value
  const term = search.value.toLowerCase()
  return [
    ...categories.value.filter(
      (c) =>
        c.categoryName.toLowerCase().includes(term) ||
        (c.code && c.code.toLowerCase().includes(term))
    ),
    ...categories.value.filter(
      (c) =>
        !c.categoryName.toLowerCase().includes(term) &&
        !(c.code && c.code.toLowerCase().includes(term))
    )
  ]
})

const fetchCategories = async (): Promise<void> => {
  const workspaceId = localStorage.getItem('selectedWorkspaceId')
  const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
  if (!workspaceIdNumber) {
    showToast(t('select_workspace_first'), 'bg-warning')
    return
  }
  try {
    const res = await controller.getCategories(1, 1000, search.value, workspaceIdNumber)
    categories.value = res.data
  } catch (error) {
    console.error('Error loading categories:', error)
    showToast(t('error_loading_categories'), 'bg-danger')
  }
}

const onSearch = (): void => {
  // Ya no hace falta llamar a fetchCategories ni ordenar, el filtro es reactivo
}

const openCreateModal = (): void => {
  newCategory.value = { categoryName: '', categoryValue: '', code: '' }
  if (createCategoryModal) {
    createCategoryModal.show()
  }
}

const saveNewCategory = async (): Promise<void> => {
  try {
    isCreating.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    await controller.createCategory(newCategory.value, workspaceIdNumber)
    if (createCategoryModal) {
      createCategoryModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchCategories()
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

const openEditModal = (cat: CategoryEntity): void => {
  editedCategory.value = { ...cat }
  if (editCategoryModal) {
    editCategoryModal.show()
  }
}

const saveEditedCategory = async (): Promise<void> => {
  try {
    isUpdating.value = true
    const workspaceId = localStorage.getItem('selectedWorkspaceId')
    const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
    await controller.updateCategory(
      editedCategory.value.id,
      editedCategory.value,
      workspaceIdNumber
    )
    if (editCategoryModal) {
      editCategoryModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchCategories()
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

const openDeleteModal = (cat: CategoryEntity): void => {
  selectedCategoryToDelete.value = cat
  if (deleteCategoryModal) {
    deleteCategoryModal.show()
  }
}

const confirmDelete = async (): Promise<void> => {
  try {
    if (selectedCategoryToDelete.value) {
      isDeleting.value = true
      await controller.deleteCategory(selectedCategoryToDelete.value.id)
      if (deleteCategoryModal) {
        deleteCategoryModal.hide()
      }
      showToast(t('operation_successful'), 'bg-success')
      fetchCategories()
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

const handleLogout = async (): Promise<void> => {
  try {
    await logoutController.logout()
    router.push('/login')
  } catch (error) {
    console.error('Error during logout:', error)
    showToast(t('operation_failed'), 'bg-danger')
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

onMounted(() => {
  fetchCategories()
  const createModalElement = document.getElementById('createCategoryModal')
  if (createModalElement) {
    createCategoryModal = new Modal(createModalElement)
  }
  const editModalElement = document.getElementById('editCategoryModal')
  if (editModalElement) {
    editCategoryModal = new Modal(editModalElement)
  }
  const deleteModalElement = document.getElementById('deleteCategoryModal')
  if (deleteModalElement) {
    deleteCategoryModal = new Modal(deleteModalElement)
  }
  if (liveToast.value && !toastInstance) {
    toastInstance = new Toast(liveToast.value)
  }
})
</script>

<style lang="scss" scoped>
@import './categories-page.style.scss';
</style>
