import type { DeleteTaskPort } from '../../domain/ports/task.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('tasks')

/**
 * Repositorio para eliminar tareas de la API
 * @implements {DeleteTaskPort}
 */
export class DeleteTaskRepository implements DeleteTaskPort {
  /**
   * Elimina una tarea por ID
   * @param {number} id ID de la tarea a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la tarea es eliminada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async deleteTask(id: number): Promise<void> {
    try {
      await api.delete(`/${id}`)
    } catch (error) {
      throw error
    }
  }
}
