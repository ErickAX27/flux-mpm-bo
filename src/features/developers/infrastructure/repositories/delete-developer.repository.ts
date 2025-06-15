import type { DeleteDeveloperPort } from '../../domain/ports/developer.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('developers')

/**
 * Repositorio para eliminar desarrolladores en la API
 * @implements {DeleteDeveloperPort}
 */
export class DeleteDeveloperRepository implements DeleteDeveloperPort {
  /**
   * Elimina un desarrollador por su ID enviando una solicitud DELETE a la API
   * @param {number} id ID del desarrollador a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async deleteDeveloper(id: number): Promise<void> {
    try {
      await api.delete(`/${id}`)
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
