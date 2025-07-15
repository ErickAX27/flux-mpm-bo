import type { TaskEntity } from '../entities/task.entity'

/**
 * Puerto para obtener tareas (con paginación y búsqueda)
 */
export interface ReadTaskPort {
  /**
   * Obtiene una lista de tareas con paginación y filtro por título
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por título
   * @param {number} [objectiveId] ID del objetivo para filtrar tareas
   * @returns {Promise<{ data: TaskEntity[]; total: number; }>} Tareas y total
   */
  getTasks(
    page: number,
    limit: number,
    search?: string,
    objectiveId?: number
  ): Promise<{ data: TaskEntity[]; total: number }>;
}

/**
 * Puerto para crear una tarea
 */
export interface CreateTaskPort {
  /**
   * Crea una nueva tarea
   * @param {Omit<TaskEntity, 'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'>} data Datos de la tarea
   * @returns {Promise<TaskEntity>} Tarea creada
   */
  createTask(
    data: Omit<
      TaskEntity,
      'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'
    >
  ): Promise<TaskEntity>;
}

/**
 * Puerto para actualizar una tarea
 */
export interface UpdateTaskPort {
  /**
   * Actualiza una tarea existente
   * @param {number} id ID de la tarea
   * @param {Partial<Omit<TaskEntity, 'id' | 'objectiveId' | 'parentTaskId' | 'complexityGrade' | 'developmentLevel' | 'developerId' | 'taskGid' | 'taskCode' | 'estimatedPessimisticMinutes' | 'estimatedOptimisticMinutes' | 'estimatedMinutes' | 'actualMinutes' | 'slackByComplexity' | 'slackByDevelopmentLevel' | 'implementationTimeMinutes' | 'incidentSlack' | 'assignedMinutes' | 'slackPercentageGc' | 'slackPercentageSdl' | 'slackPercentageTotal' | 'assignedActualMinutes' | 'startDate' | 'categories'>>} data Datos a actualizar
   * @returns {Promise<TaskEntity>} Tarea actualizada
   */
  updateTask(
    id: number,
    data: Partial<
      Omit<
        TaskEntity,
        | 'id'
        | 'objectiveId'
        | 'parentTaskId'
        | 'complexityGrade'
        | 'developmentLevel'
        | 'developerId'
        | 'taskGid'
        | 'taskCode'
        | 'estimatedPessimisticMinutes'
        | 'estimatedOptimisticMinutes'
        | 'estimatedMinutes'
        | 'actualMinutes'
        | 'slackByComplexity'
        | 'slackByDevelopmentLevel'
        | 'implementationTimeMinutes'
        | 'incidentSlack'
        | 'assignedMinutes'
        | 'slackPercentageGc'
        | 'slackPercentageSdl'
        | 'slackPercentageTotal'
        | 'assignedActualMinutes'
        | 'startDate'
        | 'categories'
      >
    >
  ): Promise<TaskEntity>;
}

/**
 * Puerto para eliminar una tarea
 */
export interface DeleteTaskPort {
  /**
   * Elimina una tarea por ID
   * @param {number} id ID de la tarea
   * @returns {Promise<void>} Sin retorno
   */
  deleteTask(id: number): Promise<void>;
}

/**
 * Puerto para obtener una tarea por ID
 */
export interface GetTaskByIdPort {
  /**
   * Obtiene una tarea por ID
   * @param {number} id ID de la tarea
   * @returns {Promise<TaskEntity>} Tarea
   */
  getTaskById(id: number): Promise<TaskEntity>;
}

export interface GetActualMinutesPort {
  getActualMinutes(taskId: number): Promise<number>;
}

export interface UpdateActualMinutesPort {
  updateActualMinutes(taskId: number, actualMinutes: number): Promise<void>;
}

export interface TaskPort {
  getActualMinutes(taskId: number): Promise<number>;
  updateActualMinutes(taskId: number, actualMinutes: number): Promise<void>;
}
