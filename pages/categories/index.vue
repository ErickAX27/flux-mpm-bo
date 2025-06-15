<template>
  <div class="dashboard-wrapper container">
    <Navbar @logout="handleLogout" />
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>{{ t('categories') }}</h2>
      <button class="btn btn-primary" @click="openCreateModal">{{ t('new_category') }}</button>
    </div>
    <div class="mb-3">
      <input
        v-model="search"
        type="text"
        class="form-control"
        :placeholder="t('search_category_placeholder')"
        @input="onSearch"
      >
    </div>
    <div class="row g-3">
      <div v-for="cat in categories" :key="cat.id" class="col-md-4">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">{{ cat.categoryName }}</h5>
            <p class="card-text mb-1">{{ t('value') }}: {{ cat.categoryValue }}</p>
            <p class="card-text mb-1">{{ t('code') }}: {{ cat.code }}</p>
            <p class="card-text mb-1">
              <small class="text-muted">{{ t('created_at') }}:
                {{ cat.createdAt ? new Date(cat.createdAt).toLocaleDateString() : 'N/A' }}</small>
            </p>
            <p class="card-text">
              <small class="text-muted">{{ t('updated_at') }}:
                {{ cat.updatedAt ? new Date(cat.updatedAt).toLocaleDateString() : 'N/A' }}</small>
            </p>
            <div class="d-flex justify-content-end gap-2">
              <button class="btn btn-outline-secondary btn-sm" @click="openEditModal(cat)">
                <i class="bi bi-pencil" />
              </button>
              <button class="btn btn-outline-danger btn-sm" @click="openDeleteModal(cat)">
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
              <button type="submit" class="btn btn-primary">{{ t('save') }}</button>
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
                <label for="editCategoryValue" class="form-label">{{ t('category_value') }}</label>
                <input
                  id="editCategoryValue"
                  v-model="editedCategory.categoryValue"
                  type="text"
                  class="form-control"
                  required
                >
              </div>
              <button type="submit" class="btn btn-primary">{{ t('save_changes') }}</button>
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
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { ref, onMounted, watch } from 'vue'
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
const total = ref(0)
const page = ref(1)
const limit = ref(6)
const search = ref('')
const totalPages = ref(1)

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

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

const fetchCategories = async (): Promise<void> => {
  try {
    const res = await controller.getCategories(page.value, limit.value, search.value)
    categories.value = res.data
    total.value = res.total
    totalPages.value = Math.ceil(total.value / limit.value)
  } catch (error) {
    console.error('Error loading categories:', error)
    showToast(t('error_loading_categories'), 'bg-danger')
  }
}

const changePage = (p: number): void => {
  if (p < 1 || p > totalPages.value) return
  page.value = p
  fetchCategories()
}

const onSearch = (): void => {
  page.value = 1
  fetchCategories()
}

const openCreateModal = (): void => {
  newCategory.value = { categoryName: '', categoryValue: '', code: '' }
  if (createCategoryModal) {
    createCategoryModal.show()
  }
}

const saveNewCategory = async (): Promise<void> => {
  try {
    await controller.createCategory(newCategory.value)
    if (createCategoryModal) {
      createCategoryModal.hide()
    }
    showToast(t('operation_successful'), 'bg-success')
    fetchCategories()
  } catch (error) {
    console.error('Error creating category:', error)
    showToast(t('operation_failed'), 'bg-danger')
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
    await controller.updateCategory(editedCategory.value.id, editedCategory.value)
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

const showToast = (message: string, bgColor: string): void => {
  if (toastInstance) {
    toastInstance.hide()
  }
  if (liveToast.value) {
    liveToast.value.querySelector('.toast-body')!.textContent = message
    liveToast.value.className = `toast align-items-center text-white border-0 ${bgColor}`
    toastInstance = new Toast(liveToast.value)
    toastInstance.show()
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
watch(limit, fetchCategories)
</script>

<style lang="scss" scoped>
@import './categories-page.style.scss';
</style>
