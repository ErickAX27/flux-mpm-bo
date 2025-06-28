import { ReadCategoryUseCase } from '../../application/read-category/read-category.usecase'
import { ReadCategoryRepository } from '../repositories/read-category.repository'
import type { CategoryEntity } from '../../domain/entities/category.entity'

/**
 * Controlador para la obtención de categorías
 * Coordina la operación de lectura y la comunicación entre la capa de aplicación y la infraestructura
 * @class ReadCategoryController
 */
export class ReadCategoryController {
  private readonly repository: ReadCategoryRepository
  private readonly readCategoryUseCase: ReadCategoryUseCase

  /**
   * Constructor del controlador de lectura de categorías
   */
  constructor() {
    this.repository = new ReadCategoryRepository()
    this.readCategoryUseCase = new ReadCategoryUseCase(this.repository)
  }

  /**
   * Obtiene categorías con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] Identificador del workspace
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Categorías y total
   */
  public async getCategories(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: CategoryEntity[]; total: number }> {
    return await this.repository.getCategories(page, limit, search, workspaceId)
  }
}
