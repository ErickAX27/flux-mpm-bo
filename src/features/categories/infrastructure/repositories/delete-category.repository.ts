import type { DeleteCategoryPort } from '../../domain/ports/category.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('categories')

/**
 * Repositorio para eliminar categorías en la API
 * @implements {DeleteCategoryPort}
 */
export class DeleteCategoryRepository implements DeleteCategoryPort {
  /**
   * Elimina una categoría por su ID enviando una solicitud DELETE a la API
   * @param {string} id ID de la categoría a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async deleteCategory(id: string): Promise<void> {
    try {
      await api.delete(`/${id}`)
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
