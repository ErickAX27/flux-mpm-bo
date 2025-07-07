import { TaskEntity } from '../../domain/entities/task.entity'
import type { UpdateTaskPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para actualizar tareas en la API
 * @implements {UpdateTaskPort}
 */
export class UpdateTaskRepository implements UpdateTaskPort {
  /**
   * Actualiza una tarea existente enviando los datos a la API
   * @param {number} id ID de la tarea a actualizar
   * @param {Partial<Omit<TaskEntity, 'id' | 'objectiveId' | 'parentTaskId' | 'complexityGrade' | 'developmentLevel' | 'developerId' | 'taskGid' | 'taskCode' | 'estimatedPessimisticMinutes' | 'estimatedOptimisticMinutes' | 'estimatedMinutes' | 'actualMinutes' | 'slackByComplexity' | 'slackByDevelopmentLevel' | 'implementationTimeMinutes' | 'incidentSlack' | 'assignedMinutes' | 'slackPercentageGc' | 'slackPercentageSdl' | 'slackPercentageTotal' | 'assignedActualMinutes' | 'startDate' | 'categories'>>} data Datos de la tarea a actualizar
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea actualizada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async updateTask(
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
  ): Promise<TaskEntity> {
    try {
      const response = await api.put(`/${id}`, data)
      const {
        objectiveId,
        parentTaskId,
        complexityGrade,
        developmentLevel,
        developerId,
        taskGid,
        taskCode,
        taskTitle,
        description,
        estimatedPessimisticMinutes,
        estimatedOptimisticMinutes,
        estimatedMinutes,
        actualMinutes,
        slackByComplexity,
        slackByDevelopmentLevel,
        implementationTimeMinutes,
        incidentSlack,
        assignedMinutes,
        slackPercentageGc,
        slackPercentageSdl,
        slackPercentageTotal,
        assignedActualMinutes,
        status,
        startDate,
        endDate,
        deletedAt,
        createdAt,
        updatedAt,
        categories
      } = response.data
      return new TaskEntity(
        id,
        objectiveId,
        parentTaskId,
        complexityGrade,
        developmentLevel,
        developerId,
        taskGid,
        taskCode,
        taskTitle,
        description,
        estimatedPessimisticMinutes,
        estimatedOptimisticMinutes,
        estimatedMinutes,
        actualMinutes,
        slackByComplexity,
        slackByDevelopmentLevel,
        implementationTimeMinutes,
        incidentSlack,
        assignedMinutes,
        slackPercentageGc,
        slackPercentageSdl,
        slackPercentageTotal,
        assignedActualMinutes,
        status,
        startDate,
        endDate,
        deletedAt,
        createdAt,
        updatedAt,
        categories
      )
    } catch (error) {
      throw error
    }
  }
}
