<template>
  <div>
    <NuxtLayout>
      <Navbar @logout="handleLogout" />
      <hr>
      <div class="dashboard-wrapper container">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div class="d-flex align-items-center">
            <button class="btn btn-link p-0 me-2" style="font-size: 1.5rem;" @click="goBackToObjectives">
              <i class="bi bi-caret-left" />
            </button>
            <h2 class="mb-0">
              {{ t('tasks_for_objective') }} <span class="fw-bold">{{ objective?.name }}</span>
            </h2>
          </div>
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
              <!-- Indicador de AutoSync -->
              <div v-if="project !== null" class="d-flex align-items-center">
                <div class="form-check form-switch">
                  <input
                    id="autoSync-indicator"
                    class="form-check-input"
                    type="checkbox"
                    :checked="project?.autoSync === 1"
                    disabled
                  >
                  <label class="form-check-label" for="autoSync-indicator">
                    <i class="bi bi-link-45deg me-1" />
                    AutoSync
                  </label>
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
                <!-- Vista de información de tarea -->
                <div v-if="taskViewMode[task.id] !== 'branches'" class="row g-2">
                  <div class="col-md-6">
                    <strong>{{ t('task_description') }}:</strong> {{ task.description }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('task_code') }}:</strong> {{ task.taskCode || '-' }}
                  </div>
                  <div class="col-md-3">
                    <strong>{{ t('developer') }}:</strong> {{ getDeveloperName(task.developerId) }}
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

                <!-- Vista de ramas -->
                <div v-else class="row g-2">
                  <div class="col-md-12">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                      <h6 class="mb-0">{{ t('branches') }}</h6>
                      <button 
                        class="btn btn-primary btn-sm"
                        :disabled="!task.taskCode"
                        @click="openCreateBranchModal(task)"
                      >
                        <i class="bi bi-plus" /> {{ t('create_branch') }}
                      </button>
                    </div>
                    
                    <div v-if="isLoadingBranches[task.id]" class="text-center my-3">
                      <span class="spinner-border spinner-border-sm" />
                      <span class="ms-2">{{ t('loading_branches') }}</span>
                    </div>
                    
                    <div v-else-if="groupedTaskBranches[task.id] && Object.keys(groupedTaskBranches[task.id]).length > 0" class="branches-container">
                      <div class="card text-center">
                        <div class="card-header">
                          <ul class="nav nav-tabs card-header-tabs">
                            <li 
                              v-for="(branches, repoId) in groupedTaskBranches[task.id]" 
                              :key="repoId"
                              class="nav-item"
                            >
                              <a 
                                class="nav-link"
                                :class="{ active: activeRepositoryTab[task.id] === Number(repoId) }"
                                href="#"
                                @click.prevent="setActiveRepositoryTab(task.id, Number(repoId))"
                              >
                                {{ branches[0]?.repository?.name || 'N/A' }}
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div class="card-body">
                          <div v-if="activeRepositoryTab[task.id]">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                              <h6 class="card-title mb-0">
                                {{ t('repository_branches') }}: {{ getActiveRepositoryName(task.id) }}
                              </h6>
                              <button 
                                class="btn btn-outline-data btn-sm"
                                :disabled="isSyncingBranches[activeRepositoryTab[task.id]]"
                                :title="t('sync_branches')"
                                @click="syncRepositoryBranches(activeRepositoryTab[task.id], task.id)"
                              >
                                <span v-if="isSyncingBranches[activeRepositoryTab[task.id]]" class="spinner-border spinner-border-sm me-1" />
                                <i v-else class="bi bi-arrow-clockwise" />
                                {{ t('sync_branches') }}
                              </button>
                            </div>
                            
                            <div class="branches-list">
                              <div 
                                v-for="branch in getActiveRepositoryBranches(task.id)" 
                                :key="branch.id"
                                class="branch-item d-flex justify-content-between align-items-center p-2 border rounded mb-2"
                              >
                                <div>
                                  <strong>{{ branch.name }}</strong>
                                </div>
                                <div class="d-flex gap-1">
                                  <button 
                                    class="btn btn-outline-danger btn-sm"
                                    :title="t('delete_branch')"
                                    @click="openDeleteBranchModal(branch, task.id)"
                                  >
                                    <i class="bi bi-trash" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div v-else class="text-center">
                            <p class="text-muted">{{ t('select_repository') }}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div v-else class="text-center my-3">
                      <p class="text-muted">{{ t('no_branches_found') }}</p>
                    </div>
                  </div>
                </div>
                <div class="d-flex justify-content-end gap-2 mt-3">
                  <button class="btn btn-outline-secondary btn-sm" @click="openEditModal(task)">
                    <i class="bi bi-pencil" /> {{ t('edit') }}
                  </button>
                  <button class="btn btn-outline-danger btn-sm" @click="openDeleteModal(task)">
                    <i class="bi bi-trash" /> {{ t('delete') }}
                  </button>
                  <button
                    class="btn btn-outline-primary btn-sm"
                    :disabled="isActive"
                    :title="$t('start_timer')"
                    @click="startTaskTimer(String(task.id), task.taskTitle || '')"
                  >
                    <i class="bi bi-stopwatch" /> {{ $t('start_timer') }}
                  </button>
                  <button
                    class="btn btn-outline-data btn-sm"
                    :title="taskViewMode[task.id] === 'branches' ? t('show_task_info') : t('show_branches')"
                    @click="toggleTaskView(task.id)"
                  >
                    <i class="bi bi-git" /> {{ taskViewMode[task.id] === 'branches' ? t('show_task_info') : t('show_branches') }}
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
                      <label class="form-label">Fecha de inicio</label>
                      <input v-model="newTaskDate" type="date" class="form-control" required>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Hora de inicio</label>
                      <input
                        v-model="newTaskTime"
                        :type="is24HourFormat ? 'time' : 'text'"
                        class="form-control"
                        required
                        :placeholder="is24HourFormat ? 'HH:mm' : 'hh:mm a'"
                      >
                    </div>
                    <div class="col-md-12">
                      <label class="form-label">Fecha y hora de fin</label>
                      <input
                        :value="newTaskEndDate && newTaskEndTime ? DateTime.fromFormat(`${newTaskEndDate} ${newTaskEndTime}`, 'yyyy-MM-dd HH:mm').toFormat('yyyy-MM-dd HH:mm') : 'Fecha y hora de fin calculada'"
                        class="form-control"
                        readonly
                        placeholder="Fecha y hora de fin calculada"
                      >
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
                    <input v-model="editTaskEndDate" type="date" class="form-control disabled" readonly>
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
                      :disabled="isUpdating"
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

        <!-- Modal de Creación de Rama -->
        <div
          id="createBranchModal"
          ref="createBranchModalRef"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="createBranchModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="createBranchModalLabel" class="modal-title">{{ t('create_branch') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  @click="closeCreateBranchModal"
                />
              </div>
              <div class="modal-body">
                <form @submit.prevent="handleCreateBranch">
                  <div class="mb-3">
                    <label class="form-label">{{ t('branch_name') }}</label>
                    <input
                      v-model="newBranch.name"
                      type="text"
                      class="form-control"
                      :placeholder="selectedTaskForBranch?.taskCode || ''"
                      readonly
                    >
                    <small class="text-muted">{{ t('branch_name_auto_generated') }}</small>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">{{ t('repository') }}</label>
                    <select v-model="newBranch.repositoryId" class="form-select" required>
                      <option value="" disabled>{{ t('select_repository') }}</option>
                      <option
                        v-for="repo in availableRepositories"
                        :key="repo.id"
                        :value="repo.id"
                      >
                        {{ repo.name }}
                      </option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">{{ t('base_branch') }}</label>
                    <select v-model="newBranch.baseBranchId" class="form-select" required>
                      <option value="" disabled>{{ t('select_base_branch') }}</option>
                      <option
                        v-for="branch in availableBaseBranches"
                        :key="branch.id"
                        :value="branch.id"
                      >
                        {{ branch.name }}
                      </option>
                    </select>
                  </div>
                  <div class="mt-4 d-flex justify-content-end gap-2">
                    <button type="button" class="btn btn-secondary" @click="closeCreateBranchModal">
                      {{ t('cancel') }}
                    </button>
                    <button
                      type="submit"
                      class="btn btn-primary"
                      :disabled="isCreatingBranch"
                    >
                      <span
                        v-if="isCreatingBranch"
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

        <!-- Modal para eliminar rama -->
        <div
          id="deleteBranchModal"
          ref="deleteBranchModalRef"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="deleteBranchModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 id="deleteBranchModalLabel" class="modal-title">{{ t('delete_branch') }}</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div class="modal-body">
                <p>{{ t('confirm_delete_branch_message') }}</p>
                <div class="alert alert-warning">
                  <strong>{{ branchToDelete?.name }}</strong>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                  {{ t('cancel') }}
                </button>
                <button
                  type="button"
                  class="btn btn-danger"
                  :disabled="isDeletingBranch"
                  @click="confirmDeleteBranch"
                >
                  <span
                    v-if="isDeletingBranch"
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
import { GetProjectByIdController } from '@/src/features/projects/infrastructure/controllers/get-project-by-id.controller'
import type { ProjectEntity } from '@/src/features/projects/domain/entities/project.entity'
import { DateTime } from 'luxon'
import { useTaskTimer } from '@/composables/use-task-timer'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const tasksPageController = new TasksPageController()
const logoutController = new LogoutController()
const getObjectiveByIdController = new GetObjectiveByIdController()
const readCategoryController = new ReadCategoryController()
const getProjectByIdController = new GetProjectByIdController()

const objectiveId = ref<number>(Number(route.params.objectiveId))
const tasks = ref<TaskEntity[]>([])
const objective = ref<ObjectiveEntity | null>(null)
const project = ref<ProjectEntity | null>(null)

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

// Computed para agrupar ramas por repositorio
const groupedTaskBranches = computed(() => {
  const grouped: Record<number, Record<number, Array<{id: number, name: string, repository?: {id: number, name: string, gitlabId: number}}>>> = {}
  
  Object.keys(taskBranches.value).forEach(taskId => {
    const taskIdNum = Number(taskId)
    const branches = taskBranches.value[taskIdNum] || []
    
    grouped[taskIdNum] = {}
    
    branches.forEach(branch => {
      const repoId = branch.repository?.id || 0
      if (!grouped[taskIdNum][repoId]) {
        grouped[taskIdNum][repoId] = []
      }
      grouped[taskIdNum][repoId].push(branch)
    })
  })
  
  return grouped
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
    // Obtener los detalles del proyecto para verificar AutoSync
    if (objective.value?.projectId) {
      await fetchProjectDetails(objective.value.projectId)
    }
  } catch (error) {
    console.error('Error loading objective details:', error)
    showToast(t('error_loading_objective_details'), 'bg-danger')
  }
}

const fetchProjectDetails = async (projectId: number): Promise<void> => {
  try {
    const proyectoRecibido = await getProjectByIdController.getProjectById(projectId)
    // Forzamos autoSync a número para evitar problemas de comparación
    project.value = {
      ...proyectoRecibido,
      autoSync: Number(proyectoRecibido.autoSync)
    }
  } catch (error) {
    console.error('Error loading project details:', error)
  }
}

// Función de sincronización con Asana
const syncProjectWithAsana = async (): Promise<void> => {
  if (!project.value?.id) return
  try {
    const axios = createAxiosInstance('projects')
    const response = await axios.post(`/${project.value.id}/asana-sync`)
    if (response.status === 200) {
      showToast(t('asana_sync_success'), 'bg-success')
    } else {
      showToast(t('asana_sync_error'), 'bg-danger')
    }
  } catch (error) {
    showToast(t('asana_sync_error'), 'bg-danger')
    console.error('Error syncing project with Asana:', error)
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
  developmentCategoryId: number | null;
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
  startDate: string;
  endDate: string;
  status: 'in_progress' | 'done';
}>({ id: null, taskTitle: '', description: '', startDate: '', endDate: '', status: 'in_progress' })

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
    startDate: task.startDate && typeof task.startDate === 'string' ? task.startDate.split('T')[0] : '',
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

// Funciones para ramas
const toggleTaskView = (taskId: number): void => {
  if (taskViewMode.value[taskId] === 'branches') {
    taskViewMode.value[taskId] = 'info'
  } else {
    taskViewMode.value[taskId] = 'branches'
    loadTaskBranches(taskId)
  }
}

const loadTaskBranches = async (taskId: number): Promise<void> => {
  isLoadingBranches.value[taskId] = true
  try {
    const branches = await tasksPageController.getTaskBranches(taskId)
    // Filtrar ramas main
    const filteredBranches = branches.filter(branch => !branch.name.toLowerCase().includes('main'))
    taskBranches.value[taskId] = filteredBranches
    
    // Establecer el primer repositorio como activo si no hay uno seleccionado
    if (filteredBranches.length > 0 && !activeRepositoryTab.value[taskId]) {
      const firstRepoId = filteredBranches[0]?.repository?.id
      if (firstRepoId) {
        activeRepositoryTab.value[taskId] = firstRepoId
      }
    }
  } catch (error) {
    console.error('Error loading task branches:', error)
    taskBranches.value[taskId] = []
  } finally {
    isLoadingBranches.value[taskId] = false
  }
}

const openCreateBranchModal = async (task: TaskEntity): Promise<void> => {
  selectedTaskForBranch.value = task
  newBranch.value.name = task.taskCode ?? ''
  newBranch.value.taskId = task.id
  newBranch.value.repositoryId = 0
  newBranch.value.baseBranchId = 0
  
  // Cargar repositorios disponibles
  await loadAvailableRepositories()
  
  // Auto-seleccionar el primer repositorio si solo hay uno
  if (availableRepositories.value.length === 1) {
    newBranch.value.repositoryId = availableRepositories.value[0].id
  }
  
  if (createBranchModal) createBranchModal.show()
}

const closeCreateBranchModal = (): void => {
  if (createBranchModal) createBranchModal.hide()
  selectedTaskForBranch.value = null
  newBranch.value = {
    name: '',
    isDefault: false,
    isProtected: false,
    repositoryId: 0,
    taskId: 0,
    baseBranchId: 0
  }
}

const loadAvailableRepositories = async (): Promise<void> => {
  try {
    const api = createAxiosInstance('repositories')
    const response = await api.get('', { 
      params: { projectId: objective.value?.projectId } 
    })
    availableRepositories.value = response.data
  } catch (error) {
    console.error('Error loading repositories:', error)
    availableRepositories.value = []
  }
}

const loadAvailableBaseBranches = async (repositoryId: number): Promise<void> => {
  try {
    const branches = await tasksPageController.getRepositoryBranches(repositoryId)
    availableBaseBranches.value = branches
  } catch (error) {
    console.error('Error loading base branches:', error)
    availableBaseBranches.value = []
  }
}

const handleCreateBranch = async (): Promise<void> => {
  if (!newBranch.value.repositoryId || !newBranch.value.baseBranchId) {
    showToast(t('validation_error'), 'bg-warning')
    return
  }
  
  isCreatingBranch.value = true
  try {
    await tasksPageController.createBranch(newBranch.value)
    showToast(t('branch_created_successfully'), 'bg-success')
    closeCreateBranchModal()

    // Recargar ramas de la tarea
    await loadTaskBranches(newBranch.value.taskId)

  } catch (error: unknown) {
    console.error('Error creating branch:', error)
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 500) {
      showToast(t('error_creating_branch'), 'bg-danger')
    } else if (apiError.response?.status === 400) {
      showToast(t('error_creating_branch'), 'bg-warning')
    } else {
      showToast(t('error_creating_branch'), 'bg-warning')
    }
  } finally {
    isCreatingBranch.value = false
  }
}



const syncRepositoryBranches = async (repositoryId: number, taskId: number): Promise<void> => {
  isSyncingBranches.value[repositoryId] = true
  
  try {
    await tasksPageController.syncRepositoryBranches(repositoryId)
    showToast(t('branches_synced_successfully'), 'bg-success')
    
    // Recargar ramas de la tarea
    await loadTaskBranches(taskId)
  } catch (error: unknown) {
    console.error('Error syncing branches:', error)
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 500) {
      showToast(t('error_syncing_branches'), 'bg-danger')
    } else if (apiError.response?.status === 400) {
      showToast(t('error_syncing_branches'), 'bg-warning')
    } else {
      showToast(t('error_syncing_branches'), 'bg-warning')
    }
  } finally {
    isSyncingBranches.value[repositoryId] = false
  }
}

const setActiveRepositoryTab = (taskId: number, repoId: number): void => {
  activeRepositoryTab.value[taskId] = repoId
}

const getActiveRepositoryName = (taskId: number): string => {
  const repoId = activeRepositoryTab.value[taskId]
  if (!repoId) return ''
  
  const branches = groupedTaskBranches.value[taskId]?.[repoId] || []
  return branches[0]?.repository?.name || 'N/A'
}

const getActiveRepositoryBranches = (taskId: number): Array<{id: number, name: string, repository?: {id: number, name: string, gitlabId: number}}> => {
  const repoId = activeRepositoryTab.value[taskId]
  if (!repoId) return []
  
  return groupedTaskBranches.value[taskId]?.[repoId] || []
}

const openDeleteBranchModal = (branch: {id: number, name: string, repository?: {id: number, name: string, gitlabId: number}}, taskId: number): void => {
  branchToDelete.value = { id: branch.id, name: branch.name, taskId }
  if (deleteBranchModal) deleteBranchModal.show()
}

const confirmDeleteBranch = async (): Promise<void> => {
  if (!branchToDelete.value) return
  
  isDeletingBranch.value = true
  try {
    await tasksPageController.deleteBranch(branchToDelete.value.id)
    showToast(t('branch_deleted_successfully'), 'bg-success')
    
    // Cerrar modal
    if (deleteBranchModal) deleteBranchModal.hide()
    
    // Recargar ramas de la tarea
    await loadTaskBranches(branchToDelete.value.taskId)
    
    branchToDelete.value = null
  } catch (error: unknown) {
    console.error('Error deleting branch:', error)
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 500) {
      showToast(t('error_deleting_branch'), 'bg-danger')
    } else if (apiError.response?.status === 400) {
      showToast(t('error_deleting_branch'), 'bg-warning')
    } else {
      showToast(t('error_deleting_branch'), 'bg-warning')
    }
  } finally {
    isDeletingBranch.value = false
  }
}

// --- VALIDACIÓN DE FECHAS ---
const today = new Date()
today.setHours(0, 0, 0, 0)
const startDateError = ref('')
const endDateError = ref('')

watch(
  () => newTask.value.startDate,
  (val): void => {
    if (val) {
      const dt = DateTime.fromISO(val)
      newTaskDate.value = dt.toFormat('yyyy-MM-dd')
      newTaskTime.value = dt.toFormat('HH:mm')
    }
  },
  { immediate: true }
)

watch(
  () => newTask.value.endDate,
  (val): void => {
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

// Eliminar referencias a validaciones de edición
// Eliminar computed y watchers relacionados con isEditDateValid y editEndDateError

// --- NUEVO: Estado para formato de hora ---
const is24HourFormat = ref(true)

// --- NUEVO: Estado para campos separados de fecha y hora ---
const newTaskDate = ref('')
const newTaskTime = ref('')
const newTaskEndDate = ref('')
const newTaskEndTime = ref('')
const editTaskDate = ref('')
const editTaskTime = ref('')
const editTaskEndDate = ref('')
const editTaskEndTime = ref('')

// --- NUEVO: Watch para autoselección de categoría de desarrollo ---
watch(
  () => newTask.value.developerId,
  (devId): void => {
    const dev = developers.value.find(d => d.id === devId)
    if (dev && dev.developmentCategoryId) {
      newTask.value.developmentLevel = dev.developmentCategoryId
    }
  }
)

// --- NUEVO: Watch para actualizar fecha/hora de fin automáticamente ---
watch([
  (): string => newTaskDate.value,
  (): string => newTaskTime.value,
  (): string => assignedActualHours.value
], ([date, time, hours]: [string, string, string]): void => {
  if (date && time && hours) {
    let remaining = Number(hours)
    let current = DateTime.fromFormat(`${date} ${time}`, 'yyyy-MM-dd HH:mm')
    // Si la hora de inicio es antes de las 9, poner a las 9
    if (current.hour < 9) current = current.set({ hour: 9, minute: 0 })
    // Si la hora de inicio es después de las 14, saltar al siguiente día hábil a las 9
    if (current.hour >= 14) {
      do {
        current = current.plus({ days: 1 }).set({ hour: 9, minute: 0 })
      } while (current.weekday > 5)
    }
    while (remaining > 0) {
      // Saltar fines de semana
      if (current.weekday > 5) {
        current = current.plus({ days: 1 }).set({ hour: 9, minute: 0 })
        continue
      }
      // Calcular horas disponibles en el día (de 9 a 14)
      const endOfWork = current.set({ hour: 14, minute: 0 })
      const available = (endOfWork.diff(current, 'hours').hours)
      if (available <= 0) {
        current = current.plus({ days: 1 }).set({ hour: 9, minute: 0 })
        continue
      }
      const toAdd = Math.min(available, remaining)
      current = current.plus({ hours: toAdd })
      remaining -= toAdd
      // Si llegamos a las 14:00, saltar al siguiente día hábil a las 9
      if (current.hour >= 14) {
        current = current.set({ hour: 14, minute: 0 })
        if (remaining > 0) {
          do {
            current = current.plus({ days: 1 }).set({ hour: 9, minute: 0 })
          } while (current.weekday > 5)
        }
      }
    }
    newTaskEndDate.value = current.toFormat('yyyy-MM-dd')
    newTaskEndTime.value = current.toFormat('HH:mm')
    newTask.value.endDate = current.toISO() || ''
  }
})

// --- NUEVO: Watch para sincronizar campos de fecha/hora con newTask ---
watch(
  () => newTask.value.startDate,
  (val): void => {
    if (val) {
      const dt = DateTime.fromISO(val)
      newTaskDate.value = dt.toFormat('yyyy-MM-dd')
      newTaskTime.value = dt.toFormat('HH:mm')
    }
  },
  { immediate: true }
)
watch(
  [(): string => newTaskDate.value, (): string => newTaskTime.value],
  ([date, time]: [string, string]): void => {
    if (date && time) {
      const dt = DateTime.fromFormat(`${date} ${time}`, 'yyyy-MM-dd HH:mm')
      newTask.value.startDate = dt.toISO() || ''
    }
  }
)

watch(
  () => editTask.value.endDate,
  (val): void => {
    if (val) {
      const dt = DateTime.fromISO(val)
      editTaskEndDate.value = dt.toFormat('yyyy-MM-dd')
      editTaskEndTime.value = dt.toFormat('HH:mm')
    }
  },
  { immediate: true }
)
watch(
  () => editTask.value.startDate,
  (val): void => {
    if (val) {
      const dt = DateTime.fromISO(val)
      editTaskDate.value = dt.toFormat('yyyy-MM-dd')
      editTaskTime.value = dt.toFormat('HH:mm')
    }
  },
  { immediate: true }
)
watch(
  [(): string => editTaskDate.value, (): string => editTaskTime.value],
  ([date, time]: [string, string]): void => {
    if (date && time) {
      const dt = DateTime.fromFormat(`${date} ${time}`, 'yyyy-MM-dd HH:mm')
      editTask.value.startDate = dt.toISO() || ''
    }
  }
)

// --- SPINNERS ---
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)

// Variables para ramas
const taskViewMode = ref<Record<number, 'info' | 'branches'>>({})
const taskBranches = ref<Record<number, Array<{id: number, name: string, repository?: {id: number, name: string, gitlabId: number}}>>>({})
const isLoadingBranches = ref<Record<number, boolean>>({})
const isSyncingBranches = ref<Record<number, boolean>>({})
const isCreatingBranch = ref(false)
const isDeletingBranch = ref(false)
const activeRepositoryTab = ref<Record<number, number>>({})
const branchToDelete = ref<{id: number, name: string, taskId: number} | null>(null)
const newBranch = ref({
  name: '',
  isDefault: false,
  isProtected: false,
  repositoryId: 0,
  taskId: 0,
  baseBranchId: 0
})
const selectedTaskForBranch = ref<TaskEntity | null>(null)
const availableRepositories = ref<Array<{id: number, name: string, gitlabId: number}>>([])
const availableBaseBranches = ref<Array<{id: number, name: string}>>([])
const createBranchModalRef = ref<HTMLElement | null>(null)
let createBranchModal: Modal | null = null
const deleteBranchModalRef = ref<HTMLElement | null>(null)
let deleteBranchModal: Modal | null = null

// Watch para cargar ramas base cuando se selecciona un repositorio
watch(() => newBranch.value.repositoryId, async (newRepoId) => {
  if (newRepoId) {
    await loadAvailableBaseBranches(newRepoId)
  } else {
    availableBaseBranches.value = []
  }
})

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
    if (project.value?.autoSync === 1) {
      await syncProjectWithAsana()
    }
    showToast(t('operation_successful'), 'bg-success')
    closeCreateModal()
    fetchTasks()
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 500) {
      showToast(t('operation_failed'), 'bg-danger')
    } else if (apiError.response?.status === 400 || apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-warning')
    }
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
    if (project.value?.autoSync === 1) {
      await syncProjectWithAsana()
    }
    showToast(t('operation_successful'), 'bg-success')
    closeEditModal()
    fetchTasks()
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 500) {
      showToast(t('operation_failed'), 'bg-danger')
    } else if (apiError.response?.status === 400 || apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-warning')
    }
  } finally {
    isUpdating.value = false
  }
}

const handleDeleteTask = async (): Promise<void> => {
  isDeleting.value = true
  try {
    if (!deleteTaskData.value) return
    await tasksPageController.deleteTask(deleteTaskData.value.id)
    if (project.value?.autoSync === 1) {
      await syncProjectWithAsana()
    }
    showToast(t('operation_successful'), 'bg-success')
    closeDeleteModal()
    fetchTasks()
  } catch (error: unknown) {
    const apiError = error as { response?: { status: number } }
    if (apiError.response?.status === 500) {
      showToast(t('operation_failed'), 'bg-danger')
    } else if (apiError.response?.status === 400 || apiError.response?.status === 422) {
      showToast(t('validation_error'), 'bg-warning')
    } else {
      showToast(t('operation_failed'), 'bg-warning')
    }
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

function getDeveloperName(developerId: number): string {
  const developer = developers.value.find((d) => d.id === developerId)
  if (!developer) return ''
  return getPersonName(developer.personId)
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

const { startTaskTimer, isActive, timerMessage } = useTaskTimer()

watch(timerMessage, (msg) => {
  if (msg) {
    let toastMsg = msg
    if (msg.includes('Ya hay un cronómetro activo')) toastMsg = t('timer_active')
    if (msg.includes('Cronómetro iniciado para')) toastMsg = t('timer_started')
    showToast(toastMsg, 'bg-success')
  }
})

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
  if (createBranchModalRef.value) createBranchModal = new Modal(createBranchModalRef.value)
  if (deleteBranchModalRef.value) deleteBranchModal = new Modal(deleteBranchModalRef.value)
  // Inicializar toast correctamente usando el ref
  if (liveToast.value) {
    toastInstance = new Toast(liveToast.value)
  }
})
onUnmounted((): void => {
  createTaskModal = null
  editTaskModal = null
  deleteTaskModal = null
  createBranchModal = null
})
</script>

<style lang="scss" scoped>
@import '../task-page.style.scss';
</style>
