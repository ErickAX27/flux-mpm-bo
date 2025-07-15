/**
 * Repositorio para obtener los minutos actuales de una tarea desde la API.
 * @class GetActualMinutesRepository
 * @description Implementa el método getActualMinutes usando la instancia de axios configurada.
 */
import type { TaskPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para obtener los minutos actuales de una tarea desde la API.
 * @class GetActualMinutesRepository
 * @description Implementa el método getActualMinutes usando la instancia de axios configurada.
 */
export class GetActualMinutesRepository implements Pick<TaskPort, 'getActualMinutes'> {
  /**
   * Obtiene los minutos actuales de una tarea desde la API.
   * @param {number} taskId ID de la tarea
   * @returns {Promise<number>} Minutos actuales de la tarea
   */
  async getActualMinutes(taskId: number): Promise<number> {
    const response = await api.get(`/${taskId}/actual-minutes`)
    return response.data.actualMinutes || 0
  }
} 
