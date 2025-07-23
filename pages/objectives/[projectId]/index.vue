<template>
  <div>
    <NuxtLayout>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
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
            <div class="row align-items-start">
              <!-- Columna izquierda: Detalles del proyecto -->
              <div class="col-12 col-md-6">
                <h5 class="card-title">{{ t('project_details') }}</h5>
                <p class="card-text mb-1">
                  {{ t('project_name') }}: <span class="fw-bold">{{ project?.name }}</span>
                </p>
                <p class="card-text mb-1">
                  {{ t('project_description') }}: {{ project?.description }}
                </p>
                <p class="card-text mb-1">{{ t('project_code') }}: {{ project?.code }}</p>
                <p class="card-text mb-1">{{ t('project_status') }}: {{ t(project?.status ? project?.status.toLowerCase() : 'not_available') }}</p>
                <p class="card-text mb-1">
                  {{ t('project_manager') }}:
                  {{ project?.personId ? getPersonName(project.personId) : t('not_available') }}
                </p>
                <p class="card-text mb-1">
                  {{ t('category') }}:
                  {{ project?.categoryId ? getProjectCategoryName(project.categoryId) : t('not_available') }}
                </p>
                <div class="d-flex flex-wrap gap-2 mt-3 align-items-center">
                  <button
                    class="btn btn-success btn-sm flex-grow-1 flex-md-grow-0"
                    style="min-width: 140px;"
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
                    class="btn btn-info btn-sm flex-grow-1 flex-md-grow-0"
                    style="min-width: 140px;"
                    :disabled="Number(project?.webhookOn) === 1 || isCreatingWebhook"
                    @click="openAsanaWebhookModal"
                  >
                    <span v-if="isCreatingWebhook" class="spinner-border spinner-border-sm me-2" role="status" />
                    <i class="bi bi-bell" /> {{ t('asana_monitoring') }}
                  </button>
                </div>
                <div class="mt-3 mb-2">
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
              <!-- Columna derecha: Switch + visualización -->
              <div class="col-12 col-md-6">
                <div class="d-flex justify-content-end mb-0">
                  <div class="btn-group" role="group">
                    <button
                      class="btn btn-switcher"
                      :class="{ active: showChart }"
                      @click="showChart = true"
                    >
                      <i class="bi bi-activity" /> {{ t('asana_activity') }}
                    </button>
                    <button
                      class="btn btn-switcher"
                      :class="{ active: !showChart }"
                      @click="showChart = false"
                    >
                      <i class="bi bi-list-task" /> {{ t('project_progress_switch') }}
                    </button>
                  </div>
                </div>
                <div v-if="showChart">
                  <ObjectiveActivityChart
                    :objectives="objectivesForChart"
                    :logs="activityLogs"
                    :scale="chartScale"
                    @update:scale="(val) => (chartScale = val as ScaleType)"
                  />
                </div>
                <div v-else>
                  <div class="card project-progress-card">
                    <div class="card-header  text-white">
                      <h5 class="card-title mb-2">
                        <i class="bi bi-activity" /> {{ t('project_progress') }}
                      </h5>
                    </div>
                    <div class="card-body">
                      <div class="mb-3">
                        <label class="form-label fw-bold">{{ t('approx_implementation_date') }}</label>
                        <div class="d-flex align-items-center gap-2 form-label fw-bold">
                          <span v-if="approxImplementationDate">
                            <button
                              class="btn btn-outline-success btn-sm fw-bold d-flex align-items-center"
                              style="font-size: 1.1rem;"
                              @click="openCalendarModal"
                            >
                              {{ approxImplementationDate }}
                              <i class="bi bi-calendar ms-2" />
                            </button>
                          </span>
                          <span v-else>{{ t('not_available') }}</span>
                          <button 
                            :disabled="isLoadingTasks"
                            class="btn btn-outline-secondary btn-sm"
                            :title="t('refresh_task_status')"
                            @click="fetchAllTasksForObjectives"
                          >
                            <i class="bi bi-arrow-clockwise" :class="{ 'spin-animated': isLoadingTasks }" />
                          </button>
                        </div>
                      </div>
                      <div class="mb-3">
                        <label class="form-label">
                          <i class="fas fa-tasks" /> {{ t('general_progress') }}
                        </label>
                        <div v-if="isAnalysis" class="alert alert-info text-center fw-bold">
                          <i class="fas fa-info-circle me-2" /> {{ t('in_analysis_phase') }}
                        </div>
                        <div v-else>
                          <div class="timeline-progress-wrapper mb-1">
                            <div class="timeline-progress-bar">
                              <div class="timeline-progress-bar-fill" :style="`width: ${timelinePercent}%`" />
                              <div class="timeline-progress-dot" :style="`left: calc(${timelinePercent}% - 7px)`" />
                            </div>
                          </div>
                          <div
                            class="progress"
                            role="progressbar"
                            aria-label="Progreso general"
                            :aria-valuenow="progressPercent"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            style="height: 10px"
                          >
                            <div class="progress-bar bg-success" :style="`width: ${progressPercent}%`" />
                          </div>
                          <small class="text-muted"> {{ t('progress') }} {{ progressPercent }}%</small>
                        </div>
                      </div>
                      <div class="mb-3 position-relative">
                        <label class="form-label">
                          <i class="fas fa-layer-group" /> {{ t('segment_progress') }}
                        </label>
                        <div class="d-flex flex-wrap gap-2 mb-2 align-items-center justify-content-center">
                          <span class="badge bg-success fs-6 flex-shrink-0 badge-fixed-width">
                            <i class="fas fa-check-circle me-1" /> {{ t('tasks_completed') }}: {{ allTasks.filter(t => t.status === 'done').length }}
                          </span>
                          <span class="badge bg-secondary fs-6 flex-shrink-0 badge-fixed-width">
                            <i class="fas fa-hourglass-half me-1" /> {{ t('tasks_pending') }}: {{ allTasks.filter(t => t.status !== 'done').length }}
                          </span>
                        </div>
                        <!-- Icono de advertencia a la derecha de la barra -->
                        <i
                          v-if="showAlert"
                          class="fas fa-exclamation-triangle text-warning blink-animated alert-side"
                          :title="t('exceeded_time_alert')"
                        />
                        <div class="progress-stacked" style="position: relative;">
                          <div
                            class="progress"
                            role="progressbar"
                            aria-label="Completado"
                            :aria-valuenow="percentCompleted"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            :style="`width: ${percentCompleted}%`"
                          >
                            <div class="progress-bar bg-success" />
                          </div>
                          <div
                            class="progress"
                            role="progressbar"
                            aria-label="Problemas"
                            :aria-valuenow="percentProblems"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            :style="`width: ${percentProblems}%`"
                          >
                            <div class="progress-bar bg-danger" />
                          </div>
                          <div
                            class="progress"
                            role="progressbar"
                            aria-label="Pendiente"
                            :aria-valuenow="percentPending"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            :style="`width: ${percentPending}%`"
                          >
                            <div class="progress-bar bg-secondary" />
                          </div>
                        </div>
                        <!-- Icono de advertencia a la derecha de la barra -->
                        <i
                          v-if="showAlert"
                          class="fas fa-exclamation-triangle text-warning blink-animated alert-side"
                          :title="t('exceeded_time_alert')"
                        />
                        <div class="mt-2">
                          <small class="text-success">
                            <i class="fas fa-check-circle" /> {{ t('current_time') }}: {{ completedTimeFormatted }}
                          </small>
                          <br>
                          <small class="text-danger">
                            <i class="fas fa-times-circle" /> {{ t('exceeded_time') }}: {{ problemsTimeFormatted }}
                          </small>
                          <br>
                          <small class="text-muted">
                            <i class="fas fa-circle" /> {{ t('remaining_time') }}: {{ pendingTimeFormatted }}
                          </small>
                          <div
                            v-if="showTimeAlert || lateTasks.length > 0"
                            class="icon-group-alert ms-auto mb-1"
                          >
                            <div class="d-flex align-items-center justify-content-end w-100" style="width: 34px; height: 34px; gap: 8px; border-width: 2px;">
                              <span v-if="showTimeAlert" class="timeline-alert-icon group-icon" :title="t('below_estimated_hours_alert')" style="width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;">
                                <i class="bi bi-clock" />
                              </span>
                              <div
                                v-show="lateTasks.length > 0"
                                class="btn btn-outline-danger btn-sm rounded-circle p-0 late-tasks-indicator-btn group-icon"
                                :class="{ 'active': lateTasks.length > 0 }"
                                style="width: 34px; height: 34px; position: relative; background:none; border-width: 2px;"
                                @mouseenter="showLatePopup = true"
                                @mouseleave="showLatePopup = false"
                              >
                                <i class="bi bi-calendar2-x-fill" style="font-size: 1.2rem;" />
                                <span v-if="lateTasks.length > 0" class="late-count">{{ lateTasks.length }}</span>
                                <div v-if="showLatePopup" class="late-tasks-popup">
                                  <template v-if="lateTasks.length > 0">
                                    <div class="popup-title">{{ t('late_tasks') }} :</div>
                                    <ul>
                                      <li v-for="task in lateTasks" :key="task.id">
                                        <strong>{{ task.taskTitle }}</strong>
                                        <br>
                                        <small>{{t('objective')}} :{{ getObjectiveName(task.objectiveId) }}</small>
                                      </li>
                                    </ul>
                                  </template>
                                  <template v-else>
                                    <div class="popup-title">{{t('on_time')}}</div>
                                  </template>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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

        <!-- Modal de Calendario de Entregas de Tareas -->
        <div
          id="calendarModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="calendarModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-lg">
            <div class="modal-content">
              <div class="modal-header bg-primary text-white">
                <h5 id="calendarModalLabel" class="modal-title">
                  {{ t('task_delivery_calendar') }}
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" />
              </div>
              <div class="modal-body">
                <div class="d-flex flex-wrap gap-2 mb-3 align-items-center">
                  <input
                    v-model="calendarSearch"
                    type="text"
                    class="form-control"
                    style="max-width: 250px;"
                    :placeholder="t('search_task_by_title')"
                  >
                  <select v-model="calendarMonth" class="form-select" style="width: 120px;">
                    <option v-for="(m, idx) in months" :key="idx" :value="idx">{{ m }}</option>
                  </select>
                  <select v-model="calendarYear" class="form-select" style="width: 100px;">
                    <option v-for="y in calendarYears" :key="y" :value="y">{{ y }}</option>
                  </select>
                  <button type="button" class="btn btn-outline-secondary ms-auto" data-bs-dismiss="modal">
                    {{ t('close') }}
                  </button>
                </div>
                <div class="table-responsive">
                  <table class="table table-bordered calendar-table w-100">
                    <thead class="table-light">
                      <tr>
                        <th v-for="d in weekDays" :key="d" class="text-center">{{ d }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="week in calendarMatrix" :key="week[0]?.date">
                        <td
                          v-for="day in week"
                          :key="day.date"
                          class="calendar-cell position-relative"
                          :class="{
                            'bg-light': !day.day,
                            'today': day.isToday,
                            'has-tasks': day.tasks.length > 0
                          }"
                          :style="day.tasks.length ? 'height:auto; min-height:70px; vertical-align:top; word-break:break-word; white-space:normal;' : ''"
                        >
                          <div class="calendar-day-number">{{ day.day }}</div>
                          <div v-if="day.tasks.length" class="calendar-tasks-list">
                            <div
                              v-for="task in day.tasks"
                              :key="task.id"
                              class="calendar-task-item"
                              @click="showTaskDetails(day.tasks, day.date)"
                            >
                              <i
                                v-if="task.status === 'done'"
                                class="bi bi-check-circle-fill text-success"
                              />
                              <i
                                v-else-if="isTaskLate(task)"
                                class="bi bi-exclamation-circle-fill text-danger"
                              />
                              <i
                                v-else
                                class="bi bi-clock-fill text-warning"
                              />
                              <span class="task-title">{{ task.taskTitle }}</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal de Detalles de Tarea(s) -->
        <div
          id="taskDetailsModal"
          class="modal fade"
          tabindex="-1"
          aria-labelledby="taskDetailsModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header bg-info text-white">
                <h5 id="taskDetailsModalLabel" class="modal-title">
                  {{ t('task_details') }} - {{ formatDate(selectedDayDate) }}
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" />
              </div>
              <div class="modal-body">
                <div v-if="selectedTasksForDay.length">
                  <div v-for="task in selectedTasksForDay" :key="task.id" class="task-details-card mb-3">
                    <div class="task-header d-flex justify-content-between align-items-center mb-2">
                      <h6 class="mb-0">{{ task.taskTitle }}</h6>
                      <span 
                        class="badge"
                        :class="{
                          'bg-success': task.status === 'done',
                          'bg-danger': isTaskLate(task),
                          'bg-primary': !isTaskLate(task) && task.status !== 'done'
                        }"
                      >
                        {{ getTaskStatus(task) }}
                      </span>
                    </div>
                    <div class="task-body">
                      <p class="mb-2"><strong>{{ t('description') }}:</strong> {{ task.description || t('not_available') }}</p>
                      <p class="mb-2"><strong>{{ t('task_code') }}:</strong> {{ task.taskCode || t('not_available') }}</p>
                      <div class="developer-info">
                        <p class="mb-1">
                          <i class="bi bi-person-fill me-1" />
                          <strong>{{ t('developer') }}:</strong> {{ getDeveloperInfo(task.developerId ?? -1).name }}
                        </p>
                        <p class="mb-1">
                          <i class="bi bi-code-square me-1" />
                          <strong>{{ t('development_category') }}:</strong> {{ getDevelopmentCategoryName(task.developmentLevel ?? -1) }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-else>
                  <p>{{ t('no_tasks_for_this_day') }}</p>
                </div>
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
import { format } from 'date-fns'
import { DateTime } from 'luxon'

// Interfaces para los tipos
interface Developer {
  id: number
  personId: number
  developmentCategoryId: number
  asanaAccountGid: string
  gitlabId: string
  workspaceId: number
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}

interface DevelopmentCategory {
  id: number
  name: string
  description: string
  slackPercentage: number
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}

// Reemplazar interface por type para TaskWithDetails
type TaskWithDetails = TaskEntity & {
  developerId?: number;
  description?: string;
  code?: string;
};

const { t } = useI18n()

// Estados con tipos correctos
const developers = ref<Developer[]>([])
const developmentCategories = ref<DevelopmentCategory[]>([])
const calendarModal = ref<Modal | null>(null)
const taskDetailsModal = ref<Modal | null>(null)
const calendarSearch = ref('')
const calendarMonth = ref(new Date().getMonth())
const calendarYear = ref(new Date().getFullYear())
const selectedTasksForDay = ref<TaskWithDetails[]>([])
const selectedDayDate = ref('')

// Funciones con tipos de retorno
const fetchDevelopers = async (): Promise<void> => {
  try {
    const axios = createAxiosInstance('developers')
    const response = await axios.get('')
    developers.value = response.data
  } catch (error) {
    console.error('Error fetching developers:', error)
  }
}

const fetchDevelopmentCategories = async (): Promise<void> => {
  try {
    const axios = createAxiosInstance('development-categories')
    const response = await axios.get('')
    developmentCategories.value = response.data
  } catch (error) {
    console.error('Error fetching development categories:', error)
  }
}

const getDeveloperInfo = (taskDeveloperId: number): { name: string; category: string } => {
  const developer = developers.value.find(d => d.id === taskDeveloperId)
  if (!developer) return { name: 'N/A', category: 'N/A' }
  
  const person = people.value.find(p => p.id === developer.personId)
  const category = developmentCategories.value.find(c => c.id === developer.developmentCategoryId)
  
  return {
    name: person ? `${person.firstName} ${person.lastName}` : 'N/A',
    category: category ? category.name : 'N/A'
  }
}

const isTaskLate = (task: TaskWithDetails): boolean => {
  if (task.status === 'done') return false
  if (!task.endDate) return false
  return new Date(task.endDate) < new Date()
}

const getTaskStatus = (task: TaskWithDetails): string => {
  if (task.status === 'done') return 'Completada'
  if (isTaskLate(task)) return 'Atrasada'
  return 'En progreso'
}

const openCalendarModal = (): void => {
  if (!calendarModal.value) {
    const el = document.getElementById('calendarModal')
    if (el) calendarModal.value = new Modal(el)
  }
  if (calendarModal.value) calendarModal.value.show()
}

const showTaskDetails = (tasks: TaskWithDetails[], date: string): void => {
  selectedTasksForDay.value = tasks
  selectedDayDate.value = date
  if (!taskDetailsModal.value) {
    const el = document.getElementById('taskDetailsModal')
    if (el) taskDetailsModal.value = new Modal(el)
  }
  if (taskDetailsModal.value) taskDetailsModal.value.show()
}

const formatDate = (date: string): string => {
  if (!date) return 'N/A'
  try {
    return format(new Date(date), 'dd/MM/yyyy')
  } catch {
    return date
  }
}

const calendarMatrix = computed(() => {
  // Filtrar tareas por título si hay búsqueda
  const filteredTasks = allTasks.value.filter(task => {
    if (!calendarSearch.value.trim()) return true
    return (task.taskTitle || '').toLowerCase().includes(calendarSearch.value.toLowerCase())
  })
  // Agrupar tareas por fecha de entrega (endDate)
  const tasksByDate: Record<string, TaskWithDetails[]> = {}
  for (const task of filteredTasks) {
    if (!task.endDate) continue
    const dateStr = format(new Date(task.endDate), 'yyyy-MM-dd')
    if (!tasksByDate[dateStr]) tasksByDate[dateStr] = []
    tasksByDate[dateStr].push(task as TaskWithDetails)
  }
  // Generar matriz del mes actual
  const year = calendarYear.value
  const month = calendarMonth.value
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const matrix = []
  let week = []
  // Rellenar días vacíos al inicio
  for (let i = 0; i < firstDay.getDay(); i++) {
    week.push({ day: '', date: '', isToday: false, tasks: [] })
  }
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const dateObj = new Date(year, month, d)
    const dateStr = format(dateObj, 'yyyy-MM-dd')
    week.push({
      day: d,
      date: dateStr,
      isToday: dateObj.toDateString() === new Date().toDateString(),
      tasks: tasksByDate[dateStr] || []
    })
    if (week.length === 7) {
      matrix.push(week)
      week = []
    }
  }
  // Rellenar días vacíos al final
  if (week.length) {
    while (week.length < 7) week.push({ day: '', date: '', isToday: false, tasks: [] })
    matrix.push(week)
  }
  return matrix
})

const months = [
  t('january'), t('february'), t('march'), t('april'), t('may'), t('june'),
  t('july'), t('august'), t('september'), t('october'), t('november'), t('december')
]
const weekDays = [t('sun'), t('mon'), t('tue'), t('wed'), t('thu'), t('fri'), t('sat')]
const calendarYears = Array.from({ length: 6 }, (unused, i) => new Date().getFullYear() - 2 + i)

const route = useRoute()
const router = useRouter()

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

const getProjectCategoryName = (categoryId: number): string => {
  const category = categories.value.find((c) => String(c.id) === String(categoryId))
  return category ? category.categoryName : 'N/A'
}

const getDevelopmentCategoryName = (developmentCategoryId: number): string => {
  const category = developmentCategories.value.find(c => c.id === developmentCategoryId)
  return category ? category.name : 'N/A'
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
  // Log de depuración para ver tareas cada vez que cambian los objetivos
  setTimeout(() => {
    console.error('--- DEPURACIÓN (watch objectives): allTasks ---', allTasks.value)
  }, 1000)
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
  fetchDevelopers()
  fetchDevelopmentCategories()

  // Logs de depuración para revisar los datos obtenidos
  setTimeout(() => {
    console.error('--- DEPURACIÓN: allTasks ---', allTasks.value)
    console.error('--- DEPURACIÓN: developers ---', developers.value)
    console.error('--- DEPURACIÓN: people ---', people.value)
    console.error('--- DEPURACIÓN: developmentCategories ---', developmentCategories.value)
  }, 2000)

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

  // Inicializar toast correctamente usando el ref
  if (liveToast.value) {
    toastInstance = new Toast(liveToast.value)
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
  // Porcentaje por complejidad (igual que antes)
  const totalWeight = allTasks.value.reduce((sum, t) => sum + (Number(t.complexityGrade) || 1), 0)
  const doneWeight = allTasks.value
    .filter((t) => t.status === 'done')
    .reduce((sum, t) => sum + (Number(t.complexityGrade) || 1), 0)
  const percentByComplexity = totalWeight === 0 ? 0 : (doneWeight / totalWeight) * 100

  // Porcentaje por minutos estimados completados
  const totalEstimated = allTasks.value.reduce((sum, t) => sum + (Number(t.estimatedMinutes) || 0), 0)
  const doneEstimated = allTasks.value
    .filter((t) => t.status === 'done')
    .reduce((sum, t) => sum + (Number(t.estimatedMinutes) || 0), 0)
  const percentByEstimated = totalEstimated === 0 ? 0 : (doneEstimated / totalEstimated) * 100

  // Promedio de ambos porcentajes
  return Math.round((percentByComplexity + percentByEstimated) / 2)
})

const isAnalysis = computed(() => objectives.value.length === 0 || allTasks.value.length === 0)

const objectivesForChart = computed(() =>
  filteredAndSortedObjectives.value.map((obj) => ({
    id: obj.id,
    name: obj.name,
    gid: obj.code || obj.id // Usar code como gid si existe, si no el id
  }))
)

const showChart = ref(true) // true: muestra la gráfica, false: muestra la card de progreso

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

const totalAssigned = computed(() =>
  allTasks.value.reduce((sum, t) => sum + (Number(t.assignedActualMinutes) || 0), 0)
)
const totalSlack = computed(() =>
  allTasks.value.reduce((sum, t) => sum + (Number(t.slackByDevelopmentLevel) || 0), 0)
)
const totalMax = computed(() => totalAssigned.value + totalSlack.value)

// Total de horas completadas considerando validación de fechas
// Si una tarea se completó antes de su fecha límite (updatedAt < endDate),
// solo se cuentan las horas asignadas, no las excedidas
const totalCompleted = computed(() =>
  allTasks.value.reduce((sum, t) => {
    const actual = Number(t.actualMinutes) || 0
    const assigned = Number(t.assignedActualMinutes) || 0
    
    // Si la tarea tiene updatedAt y endDate, validar si se completó antes de la fecha límite
    if (t.updatedAt && t.endDate) {
      const updatedAt = new Date(t.updatedAt)
      const endDate = new Date(t.endDate)
      
      // Si se completó antes de la fecha límite, solo contar las horas asignadas
      if (updatedAt < endDate) {
        return sum + Math.min(actual, assigned)
      }
    }
    
    // Si no hay validación de fechas o se completó después, contar todas las horas reales
    return sum + actual
  }, 0)
)

// Total de horas excedidas considerando validación de fechas
// Si una tarea se completó antes de su fecha límite (updatedAt < endDate),
// no se cuentan como horas excedidas aunque hayan tomado más tiempo
const totalProblems = computed(() =>
  allTasks.value.reduce((sum, t) => {
    const assigned = Number(t.assignedActualMinutes) || 0
    const actual = Number(t.actualMinutes) || 0
    
    // Si la tarea tiene updatedAt y endDate, validar si se completó antes de la fecha límite
    if (t.updatedAt && t.endDate) {
      const updatedAt = new Date(t.updatedAt)
      const endDate = new Date(t.endDate)
      
      // Si se completó antes de la fecha límite, no contar horas excedidas
      if (updatedAt < endDate) {
        return sum + 0 // No hay problemas si se completó a tiempo
      }
    }
    
    // Si no hay validación de fechas o se completó después, contar las horas excedidas
    return sum + (actual > assigned ? actual - assigned : 0)
  }, 0)
)

const percentCompleted = computed(() =>
  totalMax.value > 0 ? Math.min((totalCompleted.value / totalMax.value) * 100, 100) : 0
)
const percentProblems = computed(() =>
  totalMax.value > 0 ? Math.min((totalProblems.value / totalMax.value) * 100, 100) : 0
)
const percentPending = computed(() =>
  100 - percentCompleted.value - percentProblems.value
)

const showAlert = computed(() => totalProblems.value + totalCompleted.value > totalMax.value)



// Función para convertir minutos a formato días, horas y minutos
// Formato: "Xd Yh Zm (X.Yh)" donde X=días laborales, Y=horas, Z=minutos, y X.Yh=horas totales
// Considera 5 horas por día laboral (9:00 - 14:00)
const formatTimeToDHM = (totalMinutes: number): string => {
  const hoursPerDay = 5 // 5 horas por día laboral
  const totalHours = totalMinutes / 60
  const days = Math.floor(totalHours / hoursPerDay)
  const remainingHours = Math.floor(totalHours % hoursPerDay)
  const remainingMinutes = Math.floor(totalMinutes % 60)
  
  const parts: string[] = []
  
  if (days > 0) {
    parts.push(`${days}d`)
  }
  if (remainingHours > 0) {
    parts.push(`${remainingHours}h`)
  }
  if (remainingMinutes > 0) {
    parts.push(`${remainingMinutes}m`)
  }
  
  // Si no hay tiempo, mostrar 0m
  if (parts.length === 0) {
    return '0m (0.0h)'
  }
  
  const naturalFormat = parts.join(' ')
  const hoursFormat = `(${totalHours.toFixed(1)}h)`
  
  return `${naturalFormat} ${hoursFormat}`
}

// Cálculos de tiempo en formato días, horas y minutos
const completedTimeFormatted = computed(() => formatTimeToDHM(totalCompleted.value))
const problemsTimeFormatted = computed(() => formatTimeToDHM(totalProblems.value))
const pendingTimeFormatted = computed(() => formatTimeToDHM(totalMax.value - totalCompleted.value - totalProblems.value))

// Fecha Aproximada de Implementación
const approxImplementationDate = computed(() => {
  if (!allTasks.value.length) return null
  // Buscar la tarea con el startDate más bajo
  const tasksWithStartDate = allTasks.value.filter(t => t.startDate)
  if (!tasksWithStartDate.length) return null
  // Encontrar la fecha de inicio más baja
  const minStartTask = tasksWithStartDate.reduce((min, t) => {
    return new Date(t.startDate as string) < new Date(min.startDate as string) ? t : min
  }, tasksWithStartDate[0])
  let current = DateTime.fromISO(minStartTask.startDate as string)
  // Si la hora de inicio es antes de las 9, poner a las 9
  if (current.hour < 9) current = current.set({ hour: 9, minute: 0 })
  // Si la hora de inicio es después de las 14, saltar al siguiente día hábil a las 9
  if (current.hour >= 14) {
    do {
      current = current.plus({ days: 1 }).set({ hour: 9, minute: 0 })
    } while (current.weekday > 5)
  }
  // Sumar las horas totales disponibles (totalMax en horas), incluyendo horas excedidas (problemsHours)
  let totalMinutes = Number(totalMax.value)
  const extraMinutes = Number(totalProblems.value)
  if (extraMinutes > 0) {
    totalMinutes += extraMinutes
  }
  let remaining = totalMinutes / 60 // Convertir minutos a horas
  while (remaining > 0) {
    // Saltar fines de semana
    if (current.weekday > 5) {
      current = current.plus({ days: 1 }).set({ hour: 9, minute: 0 })
      continue
    }
    // Calcular horas disponibles en el día (de 9 a 14)
    const endOfWork = current.set({ hour: 14, minute: 0 })
    const available = endOfWork.diff(current, 'hours').hours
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
  return format(new Date(current.toISO()!), 'dd/MM/yyyy')
})

// --- Indicador de tareas atrasadas ---
const showLatePopup = ref(false)

const lateTasks = computed(() => {
  const now = new Date()
  return allTasks.value.filter(
    (t) => t.status !== 'done' && t.endDate && new Date(t.endDate) < now
  )
})

const getObjectiveName = (objectiveId: number): string => {
  const obj = objectives.value.find(o => o.id === objectiveId)
  return obj ? obj.name : 'Sin objetivo'
}

// --- NUEVO: Cálculo de avance temporal y lógica de alerta ---
// Fecha de inicio más baja
const minStartDate = computed(() => {
  const tasksWithStartDate = allTasks.value.filter(t => t.startDate)
  if (!tasksWithStartDate.length) return null
  return tasksWithStartDate.reduce((min, t) => {
    return new Date(t.startDate as string) < new Date(min.startDate as string) ? t : min
  }, tasksWithStartDate[0]).startDate
})

// Fecha de implementación aproximada (ya existe: approxImplementationDate)

// Porcentaje temporal esperado (dónde debería ir el "punto" hoy)
const timelinePercent = computed(() => {
  if (!minStartDate.value || !approxImplementationDate.value) return 0
  const start = new Date(minStartDate.value)
  const end = new Date(approxImplementationDate.value.split('/').reverse().join('-')) // dd/MM/yyyy a yyyy-MM-dd
  const now = new Date()
  if (now <= start) return 0
  if (now >= end) return 100
  const total = end.getTime() - start.getTime()
  const current = now.getTime() - start.getTime()
  return Math.min(100, Math.max(0, (current / total) * 100))
})

// Total de tiempo optimista de todas las tareas (umbral de referencia)
// Este valor representa el tiempo mínimo esperado si todo sale perfectamente
const totalOptimisticTime = computed(() => {
  return allTasks.value.reduce((sum, t) => {
    const optimistic = Number(t.estimatedOptimisticMinutes) || 0
    return sum + optimistic
  }, 0)
})

// Total de tiempo real acumulado (considerando validación de fechas)
// Este valor representa el tiempo real invertido en todas las tareas
const totalRealTimeAccumulated = computed(() => {
  return allTasks.value.reduce((sum, t) => {
    const actual = Number(t.actualMinutes) || 0
    const assigned = Number(t.assignedActualMinutes) || 0
    
    // Si la tarea tiene updatedAt y endDate, validar si se completó antes de la fecha límite
    if (t.updatedAt && t.endDate) {
      const updatedAt = new Date(t.updatedAt)
      const endDate = new Date(t.endDate)
      
      // Si se completó antes de la fecha límite, solo contar las horas asignadas
      if (updatedAt < endDate) {
        return sum + Math.min(actual, assigned)
      }
    }
    
    // Si no hay validación de fechas o se completó después, contar todas las horas reales
    return sum + actual
  }, 0)
})

// Mostrar icono de alerta si el tiempo real acumulado está por debajo del umbral optimista
// El indicador amarillo se enciende cuando el progreso está por debajo del escenario optimista
const showTimeAlert = computed(() => {
  // Solo mostrar alerta si hay tiempo optimista definido
  if (totalOptimisticTime.value === 0) return false
  
  // El indicador se enciende si el tiempo real está por debajo del optimista
  return totalRealTimeAccumulated.value < totalOptimisticTime.value
})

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
