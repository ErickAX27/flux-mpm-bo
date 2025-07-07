import { TaskEntity } from '../../domain/entities/task.entity'
import type { CreateTaskPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para crear tareas en la API
 * @implements {CreateTaskPort}
 */
export class CreateTaskRepository implements CreateTaskPort {
  /**
   * Crea una nueva tarea enviándola a la API
   * @param {Omit<TaskEntity, 'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'>} data La tarea a crear
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea creada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async createTask(
    data: Omit<
      TaskEntity,
      'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'
    >
  ): Promise<TaskEntity> {
    try {
      const response = await api.post('', data)
      const {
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
