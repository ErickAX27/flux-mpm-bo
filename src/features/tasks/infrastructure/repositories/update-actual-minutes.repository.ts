/**
 * Repositorio para actualizar los minutos actuales de una tarea en la API.
 * @class UpdateActualMinutesRepository
 * @description Implementa el método updateActualMinutes usando la instancia de axios configurada.
 */
import type { TaskPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para actualizar los minutos actuales de una tarea en la API.
 * @class UpdateActualMinutesRepository
 * @description Implementa el método updateActualMinutes usando la instancia de axios configurada.
 */
export class UpdateActualMinutesRepository implements Pick<TaskPort, 'updateActualMinutes'> {
  /**
   * Actualiza los minutos actuales de una tarea en la API.
   * @param {number} taskId ID de la tarea
   * @param {number} actualMinutes Minutos actuales a guardar
   * @returns {Promise<void>} Promesa que se resuelve cuando se actualizan los minutos
   */
  async updateActualMinutes(taskId: number, actualMinutes: number): Promise<void> {
    await api.put(`/${taskId}/actual-minutes`, { actualMinutes })
  }
} 
