import { TaskEntity } from '../../domain/entities/task.entity'
import type { ReadTaskPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para obtener tareas de la API
 * @implements {ReadTaskPort}
 */
export class ReadTaskRepository implements ReadTaskPort {
  /**
   * Obtiene una lista de tareas con paginación y filtros
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por título
   * @param {number} [objectiveId] ID del objetivo para filtrar tareas
   * @returns {Promise<{ data: TaskEntity[]; total: number; }>} Promesa que se resuelve con las tareas y el total
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async getTasks(
    page: number,
    limit: number,
    search?: string,
    objectiveId?: number
  ): Promise<{ data: TaskEntity[]; total: number }> {
    try {
      const params: Record<string, string | number> = { page, limit }
      if (search) params.search = search
      if (objectiveId) params.objectiveId = objectiveId

      const response = await api.get('', { params })
      const tasks = response.data.map((task: unknown) => {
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
        } = task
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
      })

      return {
        data: tasks,
        total: parseInt(response.headers['x-total-count'] || '0')
      }
    } catch (error) {
      throw error
    }
  }
}
