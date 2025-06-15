import type { DeleteProjectPort } from '../../domain/ports/project.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('projects')

/**
 * Repositorio para eliminar proyectos en la API
 * @implements {DeleteProjectPort}
 */
export class DeleteProjectRepository implements DeleteProjectPort {
  /**
   * Elimina un proyecto por su ID enviando una solicitud DELETE a la API
   * @param {number} id ID del proyecto a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async deleteProject(id: number): Promise<void> {
    try {
      await api.delete(`/${id}`)
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
