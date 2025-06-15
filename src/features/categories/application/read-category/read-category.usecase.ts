import type { CategoryEntity } from '../../domain/entities/category.entity'
import type { ReadCategoryPort } from '../../domain/ports/category.ports'

/**
 * Caso de uso para obtener categorías con paginación y búsqueda
 * @class ReadCategoryUseCase
 * @description Maneja la lógica de negocio para la obtención de categorías con filtros y paginación
 */
export class ReadCategoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {ReadCategoryPort} repository - Repositorio que implementa el puerto de lectura de categorías
   */
  constructor(private readonly repository: ReadCategoryPort) {}

  /**
   * Ejecuta el caso de uso para obtener categorías
   * @param {number} page - Número de página actual
   * @param {number} limit - Límite de elementos por página
   * @param {string} [search] - Término de búsqueda opcional para filtrar por nombre
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Objeto con las categorías encontradas y el total de registros
   */
  async run(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: CategoryEntity[]; total: number }> {
    return await this.repository.getCategories(page, limit, search)
  }
}
