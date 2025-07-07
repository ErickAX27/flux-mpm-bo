import { TaskEntity } from '../../domain/entities/task.entity'
import type { GetTaskByIdPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para obtener una tarea por ID de la API
 * @implements {GetTaskByIdPort}
 */
export class GetTaskByIdRepository implements GetTaskByIdPort {
  /**
   * Obtiene una tarea por ID
   * @param {number} id ID de la tarea a obtener
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea encontrada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async getTaskById(id: number): Promise<TaskEntity> {
    try {
      const response = await api.get(`/${id}`)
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
