import { ReadCategoryController } from '@/src/features/categories/infrastructure/controllers/read-category.controller'
import { CreateCategoryController } from '@/src/features/categories/infrastructure/controllers/create-category.controller'
import { UpdateCategoryController } from '@/src/features/categories/infrastructure/controllers/update-category.controller'
import { DeleteCategoryController } from '@/src/features/categories/infrastructure/controllers/delete-category.controller'
import type { CategoryEntity } from '@/src/features/categories/domain/entities/category.entity'

export class CategoriesPageController {
  private readCategoryController: ReadCategoryController
  private createCategoryController: CreateCategoryController
  private updateCategoryController: UpdateCategoryController
  private deleteCategoryController: DeleteCategoryController

  constructor() {
    this.readCategoryController = new ReadCategoryController()
    this.createCategoryController = new CreateCategoryController()
    this.updateCategoryController = new UpdateCategoryController()
    this.deleteCategoryController = new DeleteCategoryController()
  }

  /**
   * Obtiene categorías con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Categorías y total
   */
  async getCategories(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: CategoryEntity[]; total: number }> {
    return await this.readCategoryController.getCategories(page, limit, search, workspaceId)
  }

  /**
   * Crea una nueva categoría
   * @param {Omit<CategoryEntity, 'id'>} data Datos de la categoría a crear
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría creada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async createCategory(
    data: Omit<CategoryEntity, 'id'>,
    workspaceId?: number
  ): Promise<CategoryEntity> {
    const dataWithWorkspace = workspaceId ? { ...data, workspaceId } : data
    return await this.createCategoryController.createCategory(dataWithWorkspace)
  }

  /**
   * Actualiza una categoría existente
   * @param {string} id ID de la categoría a actualizar
   * @param {Partial<Omit<CategoryEntity, 'id'>>} data Datos a actualizar de la categoría
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría actualizada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async updateCategory(
    id: string,
    data: Partial<Omit<CategoryEntity, 'id'>>,
    workspaceId?: number
  ): Promise<CategoryEntity> {
    const dataWithWorkspace = workspaceId ? { ...data, workspaceId } : data
    return await this.updateCategoryController.updateCategory(id, dataWithWorkspace)
  }

  /**
   * Elimina una categoría por ID
   * @param {string} id ID de la categoría a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async deleteCategory(id: string): Promise<void> {
    await this.deleteCategoryController.deleteCategory(id)
  }
}
