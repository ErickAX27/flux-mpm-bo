import { CategoryEntity } from '../../domain/entities/category.entity'
import type { UpdateCategoryPort } from '../../domain/ports/category.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('categories')

/**
 * Repositorio para actualizar categorías en la API
 * @implements {UpdateCategoryPort}
 */
export class UpdateCategoryRepository implements UpdateCategoryPort {
  /**
   * Actualiza una categoría existente enviándola a la API
   * @param {string} id ID de la categoría a actualizar
   * @param {Partial<Omit<CategoryEntity, 'id'>> & { workspaceId?: number }} data Datos a actualizar de la categoría
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría actualizada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async updateCategory(
    id: string,
    data: Partial<Omit<CategoryEntity, 'id'>> & { workspaceId?: number }
  ): Promise<CategoryEntity> {
    try {
      const response = await api.put(`/${id}`, { ...data, workspaceId: data.workspaceId })
      // Asumiendo que la API devuelve el objeto actualizado directamente en response.data
      const { categoryName, categoryValue, code, deletedAt, createdAt, updatedAt } = response.data
      return new CategoryEntity(
        id,
        categoryName,
        categoryValue,
        code,
        deletedAt,
        createdAt,
        updatedAt
      )
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
