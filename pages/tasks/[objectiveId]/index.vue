<template>
  <div>
    <NuxtLayout>
      <Navbar @logout="handleLogout" />
      <hr>
      <div class="dashboard-wrapper container">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h2>
            {{ t('tasks_for_objective') }} <span class="fw-bold">{{ objective?.name }}</span>
          </h2>
          <button class="btn btn-primary" @click="openCreateModal">{{ t('new_task') }}</button>
        </div>

        <div class="card mb-3">
          <div class="card-body">
            <h5 class="card-title">{{ t('objective_details') }}</h5>
            <p class="card-text mb-1">
              {{ t('objective_name') }}: <span class="fw-bold">{{ objective?.name }}</span>
            </p>
            <p class="card-text mb-1">
              {{ t('objective_description') }}: {{ objective?.objective }}
            </p>
            <p v-if="objective?.code" class="card-text mb-1">
              {{ t('objective_code') }}: {{ objective.code }}
            </p>
            <div class="d-flex gap-2 mt-3">
              <button class="btn btn-secondary btn-sm" @click="goBackToObjectives">
                {{ t('back_to_objectives') }}
              </button>
            </div>
          </div>
        </div>

        <div class="mb-3 d-flex align-items-center" style="max-width: 400px">
          <input
            v-model="search"
            type="text"
            class="form-control me-2"
            :placeholder="t('search_task_placeholder')"
            @keyup.enter="onSearch"
          >
          <button class="btn btn-primary" @click="onSearch">
            <i class="bi bi-search" />
          </button>
        </div>

        <div class="row g-4">
          <div v-for="task in filteredAndSortedTasks" :key="task.id" class="col-12">
            <div class="card mb-3 w-100" style="border-radius: 12px">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <h4 class="mb-0">{{ task.taskTitle || t('untitled_task') }}</h4>
                  <span class="task-status" :class="task.status">{{ t(task.status) }}</span>
                </div>
                <div class="row g-2">
                  <div class="col-md-6">
                    <strong>{{ t('task_description') }}:</strong> {{ task.description }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('task_code') }}:</strong> {{ task.taskCode || '-' }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('developer') }}:</strong> {{ getPersonName(task.developerId) }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('complexity_grade') }}:</strong> {{ task.complexityGrade }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('development_level') }}:</strong>
                    {{ getDevelopmentCategoryName(task.developmentLevel) }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('estimated_time') }}:</strong>
                    {{ formatMinutes((task.estimatedMinutes as number) ?? 0) }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('actual_time') }}:</strong>
                    {{ formatMinutes((task.actualMinutes as number) ?? 0) }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('start_date') }}:</strong> {{ formatDate(task.startDate ?? '') }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('end_date') }}:</strong> {{ formatDate(task.endDate ?? '') }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('assigned_actual_minutes') }}:</strong>
                    {{
                      task.assignedActualMinutes ? formatMinutes(task.assignedActualMinutes) : '-'
                    }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('slack_by_complexity') }}:</strong>
                    {{ task.slackByComplexity ? formatMinutes(task.slackByComplexity) : '-' }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('slack_by_development') }}:</strong>
                    {{
                      task.slackByDevelopmentLevel
                        ? formatMinutes(task.slackByDevelopmentLevel)
                        : '-'
                    }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('implementation_time') }}:</strong>
                    {{
                      task.implementationTimeMinutes
                        ? formatMinutes(task.implementationTimeMinutes)
                        : '-'
                    }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('incidence_slack') }}:</strong>
                    {{ task.incidentSlack ? formatMinutes(task.incidentSlack) : '-' }}
                  </div>
                  <div class="col-md-3">
                    <strong>% Holgura por complejidad:</strong> {{ task.slackPercentageGc ?? '-' }}%
                  </div>
                  <div class="col-md-3">
                    <strong>% Holgura por desarrollo:</strong> {{ task.slackPercentageSdl ?? '-' }}%
                  </div>
                  <div class="col-md-3">
                    <strong>% Holgura total:</strong> {{ task.slackPercentageTotal ?? '-' }}%
                  </div>
                  <div class="col-md-12">
                    <strong>{{ t('categories') }}:</strong>
                    <span v-if="task.categories && task.categories.length > 0">
                      <span
                        v-for="category in task.categories"
                        :key="category.id"
                        class="category-tag"
                      >
                        {{ category.categoryName }}
                      </span>
                    </span>
                    <span v-else>-</span>
                  </div>
                  <div class="col-md-12">
                    <small class="text-secondary">{{ t('created_at') }}:
                      {{
                        task.createdAt ? new Date(task.createdAt).toLocaleDateString() : 'N/A'
                      }}</small>
                  </div>
                </div>
                <div class="d-flex justify-content-end gap-2 mt-3">
                  <button class="btn btn-outline-secondary btn-sm" @click="openEditModal(task)">
                    <i class="bi bi-pencil" /> {{ t('edit') }}
                  </button>
                  <button class="btn btn-outline-danger btn-sm" @click="openDeleteModal(task)">
                    <i class="bi bi-trash" /> {{ t('delete') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="!filteredAndSortedTasks.length" class="alert alert-info mt-3" role="alert">
          {{ t('no_tasks_found') }}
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

        <!-- Modales para tareas -->
        <!-- Modal de Creación de Tarea -->
        <div
          id="createTaskModal"
          ref="createTaskModalRef"
          class="modal fade task-creation-modal"
          tabindex="-1"
          aria-labelledby="createTaskModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="createTaskModalLabel" class="modal-title">{{ t('create_task') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  @click="closeCreateModal"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="handleCreateTask">
                  <div class="row g-3">
                    <div class="col-md-6">
                      <label class="form-label">{{ t('task_title') }}</label>
                      <input
                        v-model="newTask.taskTitle"
                        type="text"
                        class="form-control"
                        :placeholder="t('task_title')"
                        maxlength="200"
                      >
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">{{ t('developer') }}</label>
                      <select v-model="newTask.developerId" class="form-select" required>
                        <option value="" disabled>{{ t('select_developer') }}</option>
                        <option
                          v-for="dev in developers"
                          :key="dev.id"
                          :value="dev.id"
                          :disabled="!dev.asanaAccountGid"
                        >
                          {{ getPersonName(dev.personId)
                          }}<span v-if="!dev.asanaAccountGid">
                            - {{ t('developer_not_linked_asana') }}</span>
                        </option>
                      </select>
                    </div>
                    <div class="col-md-12">
                      <label class="form-label">{{ t('description') }}</label>
                      <textarea
                        v-model="newTask.description"
                        class="form-control"
                        maxlength="1000"
                        :placeholder="t('description')"
                      />
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('pessimistic_time') }}</label>
                      <input
                        v-model.number="newTask.estimatedPessimisticHours"
                        type="number"
                        min="0"
                        step="0.1"
                        class="form-control blue-code"
                        required
                        :style="{ background: '#D9D2E9' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('estimated_hours') }}</label>
                      <input
                        v-model.number="newTask.estimatedHours"
                        type="number"
                        min="0"
                        step="0.1"
                        class="form-control blue-code"
                        required
                        :style="{ background: 'rgba(207,226,243,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('optimistic_time') }}</label>
                      <input
                        v-model.number="newTask.estimatedOptimisticHours"
                        type="number"
                        min="0"
                        step="0.1"
                        class="form-control blue-code"
                        required
                        :style="{ background: 'rgba(207,226,243,0.8)' }"
                      >
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">{{ t('complexity_grade') }}</label>
                      <select
                        v-model="newTask.complexityGrade"
                        class="form-select"
                        required
                        :style="{ background: 'rgba(217,210,233,0.8)' }"
                      >
                        <option value="" disabled>{{ t('select_complexity_grade') }}</option>
                        <option v-for="grade in complexityGrades" :key="grade.id" :value="grade.id">
                          {{ grade.grade }}
                        </option>
                      </select>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">{{ t('development_level') }}</label>
                      <select
                        v-model="newTask.developmentLevel"
                        class="form-select"
                        required
                        :style="{ background: 'rgba(217,210,233,0.8)' }"
                      >
                        <option value="" disabled>{{ t('select_development_level') }}</option>
                        <option v-for="cat in developmentCategories" :key="cat.id" :value="cat.id">
                          {{ cat.name }} - {{ cat.description }}
                        </option>
                      </select>
                    </div>
                    <div class="col-md-12">
                      <label class="form-label">{{ t('categories') }}</label>
                      <div>
                        <div v-if="categories.length > newTask.categoryIds.length">
                          <select
                            v-model="selectedCategoryToAdd"
                            class="form-select mb-2"
                            @change="addCategory()"
                          >
                            <option value="" disabled selected>Selecciona una categoría...</option>
                            <option
                              v-for="cat in categories.filter(
                                (c) => !newTask.categoryIds.includes(Number(c.id))
                              )"
                              :key="cat.id"
                              :value="cat.id"
                            >
                              {{ cat.categoryName }} - {{ cat.code }}
                            </option>
                          </select>
                        </div>
                        <div
                          class="form-control"
                          style="
                            min-height: 48px;
                            display: flex;
                            flex-wrap: wrap;
                            gap: 0.25rem;
                            align-items: center;
                          "
                        >
                          <span
                            v-for="catId in newTask.categoryIds"
                            :key="catId"
                            class="category-tag"
                          >
                            {{
                              categories.find((c) => Number(c.id) === Number(catId))?.categoryName
                            }}
                            - {{ categories.find((c) => Number(c.id) === Number(catId))?.code }}
                            <span
                              class="ms-1 text-danger"
                              style="cursor: pointer"
                              @click="removeCategory(catId)"
                            >&times;</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div v-if="tasks.length > 0" class="col-md-12">
                      <label class="form-label">Parent Task</label>
                      <select v-model="newTask.parentTaskId" class="form-select">
                        <option value="">Ninguna</option>
                        <option v-for="task in tasks" :key="task.id" :value="task.id">
                          {{ task.taskTitle || t('untitled_task') }}
                        </option>
                      </select>
                    </div>
                    <!-- Cálculos en tiempo real -->
                    <div class="col-md-4">
                      <label class="form-label">{{ t('calculated_time') }}</label>
                      <input
                        :value="calculatedEstimatedHours"
                        class="form-control blue-code"
                        readonly
                        :style="{ background: 'rgba(217,210,233,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('slack_by_complexity') }}</label>
                      <input
                        :value="slackByComplexityHours"
                        class="form-control gray-code"
                        readonly
                        :style="{ background: 'rgba(217,210,233,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('slack_by_development') }}</label>
                      <input
                        :value="slackByDevelopmentHours"
                        class="form-control gray-code"
                        readonly
                        :style="{ background: 'rgba(217,210,233,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('implementation_time') }} (%)</label>
                      <input
                        v-model.number="implementationPercentage"
                        type="number"
                        min="0"
                        max="100"
                        step="1"
                        class="form-control gray-code"
                        :style="{ background: 'rgba(252,229,205,0.8)' }"
                        required
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('incidence_slack') }} (%)</label>
                      <input
                        v-model.number="incidencePercentage"
                        type="number"
                        min="0"
                        max="100"
                        step="1"
                        class="form-control gray-code"
                        :style="{ background: 'rgba(252,229,205,0.8)' }"
                        required
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">{{ t('assigned_actual_minutes') }}</label>
                      <input
                        :value="assignedActualHours"
                        class="form-control aqua-code"
                        readonly
                        :style="{ background: 'rgba(208,224,227,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">% Holgura por complejidad</label>
                      <input
                        :value="slackPercentageGc"
                        class="form-control orange-code"
                        readonly
                        :style="{ background: 'rgba(252,229,205,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">% Holgura por desarrollo</label>
                      <input
                        :value="slackPercentageSdl"
                        class="form-control orange-code"
                        readonly
                        :style="{ background: 'rgba(252,229,205,0.8)' }"
                      >
                    </div>
                    <div class="col-md-4">
                      <label class="form-label">% Holgura total</label>
                      <input
                        :value="slackPercentageTotal"
                        class="form-control orange-code"
                        readonly
                        :style="{ background: 'rgba(252,229,205,0.8)' }"
                      >
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">{{ t('start_date') }}</label>
                      <input
                        v-model="newTask.startDate"
                        type="date"
                        class="form-control"
                        required
                        :style="{ background: '#FCE5CD' }"
                      >
                      <div v-if="startDateError" style="color: #d32f2f; font-size: 0.9em">
                        {{ startDateError }}
                      </div>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">{{ t('end_date') }}</label>
                      <input
                        v-model="newTask.endDate"
                        type="date"
                        class="form-control"
                        required
                        :style="{ background: '#FCE5CD' }"
                      >
                      <div v-if="endDateError" style="color: #d32f2f; font-size: 0.9em">
                        {{ endDateError }}
                      </div>
                    </div>
                  </div>
                  <div class="mt-4 d-flex justify-content-end gap-2">
                    <button type="button" class="btn btn-secondary" @click="closeCreateModal">
                      {{ t('cancel') }}
                    </button>
                    <button
                      type="submit"
                      class="btn btn-primary"
                      :disabled="!isDateValid || isCreating"
                    >
                      <span
                        v-if="isCreating"
                        class="spinner-border spinner-border-sm me-2"
                        role="status"
                      />
                      {{ t('create') }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal de Edición de Tarea -->
        <div
          id="editTaskModal"
          ref="editTaskModalRef"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="editTaskModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="editTaskModalLabel" class="modal-title">{{ t('edit_task') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  @click="closeEditModal"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="handleEditTask">
                  <div class="mb-3">
                    <label class="form-label">{{ t('task_title') }}</label>
                    <input
                      v-model="editTask.taskTitle"
                      type="text"
                      class="form-control"
                      maxlength="200"
                    >
                  </div>
                  <div class="mb-3">
                    <label class="form-label">{{ t('description') }}</label>
                    <textarea
                      v-model="editTask.description"
                      class="form-control"
                      maxlength="1000"
                    />
                  </div>
                  <div class="mb-3">
                    <label class="form-label">{{ t('end_date') }}</label>
                    <input v-model="editTask.endDate" type="date" class="form-control">
                    <div v-if="editEndDateError" style="color: #d32f2f; font-size: 0.9em">
                      {{ editEndDateError }}
                    </div>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">{{ t('status') }}</label>
                    <select v-model="editTask.status" class="form-select">
                      <option value="in_progress">{{ t('in_progress') }}</option>
                      <option value="done">{{ t('done') }}</option>
                    </select>
                  </div>
                  <div class="mt-4 d-flex justify-content-end gap-2">
                    <button type="button" class="btn btn-secondary" @click="closeEditModal">
                      {{ t('cancel') }}
                    </button>
                    <button
                      type="submit"
                      class="btn btn-primary"
                      :disabled="isUpdating || !isEditDateValid"
                    >
                      <span
                        v-if="isUpdating"
                        class="spinner-border spinner-border-sm me-2"
                        role="status"
                      />
                      {{ t('save_changes') }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal de Eliminación de Tarea -->
        <div
          id="deleteTaskModal"
          ref="deleteTaskModalRef"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="deleteTaskModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header bg-danger text-white">
                <h5 id="deleteTaskModalLabel" class="modal-title">{{ t('delete_task') }}</h5>
                <button
                  type="button"
                  class="btn-close btn-close-white"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  @click="closeDeleteModal"
                />
              </div>
              <div class="modal-body">
                {{ t('confirm_delete_task_part1')
                }}<span class="fw-bold">{{ deleteTaskData?.taskTitle || t('untitled_task') }}</span>{{ t('confirm_delete_task_part2') }}
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="closeDeleteModal">
                  {{ t('cancel') }}
                </button>
                <button
                  type="button"
                  class="btn btn-danger"
                  :disabled="isDeleting"
                  @click="handleDeleteTask"
                >
                  <span
                    v-if="isDeleting"
                    class="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  {{ t('delete') }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { ref, onMounted, computed, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Modal, Toast } from 'bootstrap'
import { useI18n } from 'vue-i18n'
import { LogoutController } from '@/src/features/auth/infrastructure/controllers/logout.controller'
import { TasksPageController } from '../tasks-page.controller'
import type { TaskEntity } from '@/src/features/tasks/domain/entities/task.entity'
import type { ObjectiveEntity } from '@/src/features/objectives/domain/entities/objective.entity'
import { GetObjectiveByIdController } from '@/src/features/objectives/infrastructure/controllers/get-objective-by-id.controller'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import { ReadCategoryController } from '@/src/features/categories/infrastructure/controllers/read-category.controller'
import type { CategoryEntity } from '@/src/features/categories/domain/entities/category.entity'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const tasksPageController = new TasksPageController()
const logoutController = new LogoutController()
const getObjectiveByIdController = new GetObjectiveByIdController()
const readCategoryController = new ReadCategoryController()

const objectiveId = ref<number>(Number(route.params.objectiveId))
const tasks = ref<TaskEntity[]>([])
const objective = ref<ObjectiveEntity | null>(null)

const page = ref(1)
const limit = ref(6)
const search = ref('')
const total = ref(0)
const totalPages = ref(1)

const filteredAndSortedTasks = computed(() => {
  if (!search.value.trim()) return tasks.value
  const term = search.value.toLowerCase()
  return tasks.value.filter(
    (task) =>
      (task.taskTitle && task.taskTitle.toLowerCase().includes(term)) ||
      (task.description && task.description.toLowerCase().includes(term))
  )
})

const formatMinutes = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString()
}

const fetchObjectiveDetails = async (): Promise<void> => {
  try {
    objective.value = await getObjectiveByIdController.getObjectiveById(objectiveId.value)
  } catch (error) {
    console.error('Error loading objective details:', error)
    showToast(t('error_loading_objective_details'), 'bg-danger')
  }
}

const fetchTasks = async (): Promise<void> => {
  try {
    const res = await tasksPageController.getTasks(
      page.value,
      limit.value,
      search.value,
      objectiveId.value
    )
    tasks.value = res.data
    total.value = res.total
    totalPages.value = Math.ceil(tasks.value.length / limit.value)
  } catch (error) {
    console.error('Error loading tasks:', error)
    showToast(t('error_loading_tasks'), 'bg-danger')
  }
}

// --- MODALES Y DATOS REACTIVOS ---
const createTaskModalRef = ref(null)
const editTaskModalRef = ref(null)
const deleteTaskModalRef = ref(null)
let createTaskModal: Modal | null = null
let editTaskModal: Modal | null = null
let deleteTaskModal: Modal | null = null

// Tipos para selects
interface ComplexityGrade {
  id: number;
  grade: string;
  complexitySlackPercentage: number;
}
interface DevelopmentCategory {
  id: number;
  name: string;
  description: string;
  slackPercentage: number;
}
interface Developer {
  id: number;
  name: string;
  asanaAccountGid: string | null;
  personId: number;
}
interface Person {
  id: number;
  firstName: string;
  lastName: string;
  secondLastName: string;
}

const complexityGrades = ref<ComplexityGrade[]>([])
const developmentCategories = ref<DevelopmentCategory[]>([])
const developers = ref<Developer[]>([])
const categories = ref<CategoryEntity[]>([])
const people = ref<Person[]>([])

// Datos para crear tarea
const newTask = ref<{
  taskTitle: string;
  developerId: number;
  description: string;
  estimatedPessimisticHours: number;
  estimatedHours: number;
  estimatedOptimisticHours: number;
  complexityGrade: number;
  developmentLevel: number;
  categoryIds: number[];
  parentTaskId: number | null;
  startDate: string;
  endDate: string;
}>({
  taskTitle: '',
  developerId: 0,
  description: '',
  estimatedPessimisticHours: 0,
  estimatedHours: 0,
  estimatedOptimisticHours: 0,
  complexityGrade: 0,
  developmentLevel: 0,
  categoryIds: [],
  parentTaskId: null,
  startDate: '',
  endDate: ''
})

// Datos para editar tarea
const editTask = ref<{
  id: number | null;
  taskTitle: string;
  description: string;
  endDate: string;
  status: 'in_progress' | 'done';
}>({ id: null, taskTitle: '', description: '', endDate: '', status: 'in_progress' })

// Datos para eliminar tarea
const deleteTaskData = ref<{ id: number; taskTitle?: string } | null>(null)

// Porcentajes ajustables
const implementationPercentage = ref(30)
const incidencePercentage = ref(10)

// --- CÁLCULOS EN TIEMPO REAL ---
const calculatedEstimatedHours = computed(() => {
  const pes = Number(newTask.value.estimatedPessimisticHours) || 0
  const est = Number(newTask.value.estimatedHours) || 0
  const opt = Number(newTask.value.estimatedOptimisticHours) || 0
  return ((pes + 4 * est + opt) / 6).toFixed(2)
})
const calculatedEstimatedMinutes = computed(() =>
  Math.round(Number(calculatedEstimatedHours.value) * 60)
)

const selectedComplexity = computed(() =>
  complexityGrades.value.find((g) => g.id === newTask.value.complexityGrade)
)
const selectedDevCat = computed(() =>
  developmentCategories.value.find((c) => c.id === newTask.value.developmentLevel)
)

const slackByComplexityHours = computed(() => {
  const perc = selectedComplexity.value ? selectedComplexity.value.complexitySlackPercentage : 0
  return ((Number(calculatedEstimatedHours.value) * perc) / 100).toFixed(2)
})
const slackByDevelopmentHours = computed(() => {
  const perc = selectedDevCat.value ? selectedDevCat.value.slackPercentage : 0
  return ((Number(calculatedEstimatedHours.value) * perc) / 100).toFixed(2)
})
const implementationTimeHours = computed(() =>
  ((Number(calculatedEstimatedHours.value) * implementationPercentage.value) / 100).toFixed(2)
)
const incidenceSlackHours = computed(() =>
  ((Number(calculatedEstimatedHours.value) * incidencePercentage.value) / 100).toFixed(2)
)
const assignedActualHours = computed(() => {
  // (estimado + slack por complejidad + slack por desarrollo)
  return (
    Number(calculatedEstimatedHours.value) +
    Number(slackByComplexityHours.value) +
    Number(slackByDevelopmentHours.value)
  ).toFixed(2)
})

// Cálculos de porcentajes finales
const slackPercentageGc = computed(() =>
  selectedComplexity.value ? selectedComplexity.value.complexitySlackPercentage : 0
)
const slackPercentageSdl = computed(() =>
  selectedDevCat.value ? selectedDevCat.value.slackPercentage : 0
)
const slackPercentageTotal = computed(() => slackPercentageGc.value + slackPercentageSdl.value)

// --- FUNCIONES PARA MODALES ---
const openCreateModal = (): void => {
  Object.assign(newTask.value, {
    taskTitle: '',
    developerId: 0,
    description: '',
    estimatedPessimisticHours: 0,
    estimatedHours: 0,
    estimatedOptimisticHours: 0,
    complexityGrade: 0,
    developmentLevel: 0,
    categoryIds: [],
    parentTaskId: null,
    startDate: '',
    endDate: ''
  })
  implementationPercentage.value = 30
  incidencePercentage.value = 10
  if (createTaskModal) createTaskModal.show()
}
const closeCreateModal = async (): Promise<void> => {
  selectedCategoryToAdd.value = ''
  if (createTaskModal) createTaskModal.hide()
}

const openEditModal = (task: TaskEntity): void => {
  editTask.value = {
    id: task.id,
    taskTitle: task.taskTitle || '',
    description: task.description || '',
    endDate: task.endDate && typeof task.endDate === 'string' ? task.endDate.split('T')[0] : '',
    status: task.status === 'done' ? 'done' : 'in_progress'
  }
  if (editTaskModal) editTaskModal.show()
}
const closeEditModal = (): void => {
  if (editTaskModal) editTaskModal.hide()
}

const openDeleteModal = (task: TaskEntity): void => {
  deleteTaskData.value = { id: task.id, taskTitle: task.taskTitle || undefined }
  if (deleteTaskModal) deleteTaskModal.show()
}
const closeDeleteModal = (): void => {
  if (deleteTaskModal) deleteTaskModal.hide()
}

// --- VALIDACIÓN DE FECHAS ---
const today = new Date()
today.setHours(0, 0, 0, 0)
const startDateError = ref('')
const endDateError = ref('')

watch(
  () => newTask.value.startDate,
  (val) => {
    startDateError.value = ''
    if (val) {
      const start = new Date(val)
      start.setHours(0, 0, 0, 0)
      if (start < today) {
        startDateError.value = 'La fecha de inicio no puede ser anterior a hoy.'
      }
      if (newTask.value.endDate) {
        const end = new Date(newTask.value.endDate)
        end.setHours(0, 0, 0, 0)
        if (end < start) {
          endDateError.value = 'La fecha de fin no puede ser anterior a la fecha de inicio.'
        } else {
          endDateError.value = ''
        }
      }
    }
  }
)

watch(
  () => newTask.value.endDate,
  (val) => {
    endDateError.value = ''
    if (val && newTask.value.startDate) {
      const start = new Date(newTask.value.startDate)
      start.setHours(0, 0, 0, 0)
      const end = new Date(val)
      end.setHours(0, 0, 0, 0)
      if (end < start) {
        endDateError.value = 'La fecha de fin no puede ser anterior a la fecha de inicio.'
      }
    }
  }
)

const isDateValid = computed(() => !startDateError.value && !endDateError.value)

// --- VALIDACIÓN DE FECHAS PARA EDICIÓN ---
const editEndDateError = ref('')
watch(
  () => editTask.value.endDate,
  (val) => {
    editEndDateError.value = ''
    if (val) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const end = new Date(val)
      end.setHours(0, 0, 0, 0)
      if (end < today) {
        editEndDateError.value = 'La fecha de fin no puede ser anterior a hoy.'
      }
    }
  }
)
const isEditDateValid = computed(() => !editEndDateError.value)

// --- SPINNERS ---
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)

// --- CRUD ---
const handleCreateTask = async (): Promise<void> => {
  if (!isDateValid.value) return
  isCreating.value = true
  try {
    if (
      !newTask.value.developerId ||
      !newTask.value.complexityGrade ||
      !newTask.value.developmentLevel ||
      !newTask.value.taskTitle ||
      !newTask.value.description ||
      !newTask.value.estimatedPessimisticHours ||
      !newTask.value.estimatedHours ||
      !newTask.value.estimatedOptimisticHours ||
      !newTask.value.categoryIds.length ||
      !newTask.value.startDate ||
      !newTask.value.endDate
    ) {
      showToast(t('validation_error'), 'bg-warning')
      isCreating.value = false
      return
    }
    const payload = {
      objectiveId: objectiveId.value,
      parentTaskId: newTask.value.parentTaskId || null,
      complexityGrade: newTask.value.complexityGrade,
      developmentLevel: newTask.value.developmentLevel,
      developerId: newTask.value.developerId,
      taskTitle: newTask.value.taskTitle,
      description: newTask.value.description,
      estimatedPessimisticMinutes: Math.round(Number(newTask.value.estimatedPessimisticHours) * 60),
      estimatedOptimisticMinutes: Math.round(Number(newTask.value.estimatedOptimisticHours) * 60),
      estimatedMinutes: calculatedEstimatedMinutes.value,
      slackByComplexity: Math.round(Number(slackByComplexityHours.value) * 60),
      slackByDevelopmentLevel: Math.round(Number(slackByDevelopmentHours.value) * 60),
      implementationTimeMinutes: Math.round(Number(implementationTimeHours.value) * 60),
      incidentSlack: Math.round(Number(incidenceSlackHours.value) * 60),
      assignedActualMinutes: Math.round(Number(assignedActualHours.value) * 60),
      status: 'in_progress' as 'in_progress' | 'done',
      categoryIds: newTask.value.categoryIds.map(Number),
      taskGid: null,
      taskCode: null,
      actualMinutes: null,
      assignedMinutes: null,
      slackPercentageGc: slackPercentageGc.value,
      slackPercentageSdl: slackPercentageSdl.value,
      slackPercentageTotal: slackPercentageTotal.value,
      startDate: newTask.value.startDate,
      endDate: newTask.value.endDate
    }
    await tasksPageController.createTask(payload)
    showToast(t('operation_successful'), 'bg-success')
    closeCreateModal()
    fetchTasks()
  } catch {
    // Error silenciado intencionalmente
  } finally {
    isCreating.value = false
  }
}

const handleEditTask = async (): Promise<void> => {
  isUpdating.value = true
  try {
    await tasksPageController.updateTask(editTask.value.id as number, {
      taskTitle: editTask.value.taskTitle,
      description: editTask.value.description,
      endDate: editTask.value.endDate,
      status: editTask.value.status
    })
    showToast(t('operation_successful'), 'bg-success')
    closeEditModal()
    fetchTasks()
  } catch {
    // Error silenciado intencionalmente
  } finally {
    isUpdating.value = false
  }
}

const handleDeleteTask = async (): Promise<void> => {
  isDeleting.value = true
  try {
    if (!deleteTaskData.value) return
    await tasksPageController.deleteTask(deleteTaskData.value.id)
    showToast(t('operation_successful'), 'bg-success')
    closeDeleteModal()
    fetchTasks()
  } catch {
    // Error silenciado intencionalmente
  } finally {
    isDeleting.value = false
  }
}

// --- CARGA DE DATOS PARA SELECTS ---
const fetchComplexityGrades = async (): Promise<void> => {
  const api = createAxiosInstance('complexity-grades')
  const res = await api.get('')
  complexityGrades.value = res.data
}
const fetchDevelopmentCategories = async (): Promise<void> => {
  const api = createAxiosInstance('development-categories')
  const res = await api.get('')
  developmentCategories.value = res.data
}
const fetchDevelopers = async (): Promise<void> => {
  const workspaceId = localStorage.getItem('selectedWorkspaceId')
  if (!workspaceId) return
  const api = createAxiosInstance('developers')
  const res = await api.get(`?workspaceId=${workspaceId}`)
  developers.value = res.data
}
const fetchPeople = async (): Promise<void> => {
  const api = createAxiosInstance('people')
  const res = await api.get('')
  people.value = res.data
}
const fetchCategories = async (): Promise<void> => {
  const workspaceId = localStorage.getItem('selectedWorkspaceId')
  const workspaceIdNumber = workspaceId ? parseInt(workspaceId, 10) : undefined
  if (!workspaceIdNumber) return
  const res = await readCategoryController.getCategories(1, 100, '', workspaceIdNumber)
  categories.value = res.data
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

const goBackToObjectives = (): void => {
  router.push(`/objectives/${objective.value?.projectId}`)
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

const liveToast = ref<HTMLElement | null>(null)
let toastInstance: Toast | null = null

function getPersonName(personId: number): string {
  const person = people.value.find((p) => p.id === personId)
  if (!person) return ''
  return `${person.firstName} ${person.lastName} ${person.secondLastName || ''}`
}

const onSearch = async (): Promise<void> => {
  page.value = 1
  await fetchTasks()
}

const selectedCategoryToAdd = ref('')
const addCategory = (): void => {
  if (selectedCategoryToAdd.value) {
    const id = Number(selectedCategoryToAdd.value)
    if (!newTask.value.categoryIds.includes(id)) {
      newTask.value.categoryIds.push(id)
    }
    selectedCategoryToAdd.value = ''
  }
}
const removeCategory = (catId: number): void => {
  newTask.value.categoryIds = newTask.value.categoryIds.filter(
    (id) => Number(id ?? 0) !== Number(catId)
  )
}

const getDevelopmentCategoryName = (id: number | null): string => {
  if (id === null || id === undefined) return '-'
  const cat = developmentCategories.value.find((c) => c.id === id)
  return cat ? cat.name : '-'
}

onMounted((): void => {
  fetchObjectiveDetails()
  fetchTasks()
  fetchComplexityGrades()
  fetchDevelopmentCategories()
  fetchDevelopers()
  fetchPeople()
  fetchCategories()
  // Inicializar modales
  if (createTaskModalRef.value) createTaskModal = new Modal(createTaskModalRef.value)
  if (editTaskModalRef.value) editTaskModal = new Modal(editTaskModalRef.value)
  if (deleteTaskModalRef.value) deleteTaskModal = new Modal(deleteTaskModalRef.value)
  // Inicializar toast
  const toastElement = document.querySelector('.toast')
  if (toastElement) {
    toastInstance = new Toast(toastElement)
  }
})
onUnmounted((): void => {
  createTaskModal = null
  editTaskModal = null
  deleteTaskModal = null
})
</script>

<style lang="scss" scoped>
@import '../task-page.style.scss';
</style>
