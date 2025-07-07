import { CategoryEntity } from '../../domain/entities/category.entity'
import type { CreateCategoryPort } from '../../domain/ports/category.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('categories')

/**
 * Repositorio para crear categorías en la API
 * @implements {CreateCategoryPort}
 */
export class CreateCategoryRepository implements CreateCategoryPort {
  /**
   * Crea una nueva categoría enviándola a la API
   * @param {Omit<CategoryEntity, 'id'> & { workspaceId?: number }} data Datos de la categoría a crear
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría creada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async createCategory(
    data: Omit<CategoryEntity, 'id'> & { workspaceId?: number }
  ): Promise<CategoryEntity> {
    try {
      const response = await api.post('', { ...data, workspaceId: data.workspaceId })
      const { id, name, description, deletedAt, createdAt, updatedAt } = response.data
      return new CategoryEntity(id, name, description, deletedAt, createdAt, updatedAt)
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
