import { CategoryEntity } from '../../domain/entities/category.entity'
import type { ReadCategoryPort } from '../../domain/ports/category.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('categories')

interface CategoryResponse {
  id: string;
  categoryName: string;
  categoryValue: string;
  code: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface QueryParams {
  page: number;
  limit: number;
  search?: string;
}

/**
 * Repositorio para obtener categorías desde la API
 * @implements {ReadCategoryPort}
 */
export class ReadCategoryRepository implements ReadCategoryPort {
  /**
   * Obtiene una lista de categorías con paginación y filtro por nombre
   * @param {number} page - Página actual
   * @param {number} limit - Cantidad por página
   * @param {string} [search] - Filtro por nombre
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Categorías y total
   */
  async getCategories(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: CategoryEntity[]; total: number }> {
    const params: QueryParams = { page, limit }
    if (search) params.search = search
    const response = await api.get('', { params })

    const categoriesData = response.data as CategoryResponse[]

    const mappedCategories = categoriesData.map(
      (category) =>
        new CategoryEntity(
          category.id,
          category.categoryName,
          category.categoryValue,
          category.code,
          category.deletedAt,
          category.createdAt,
          category.updatedAt
        )
    )

    const totalCount = parseInt(response.headers['x-total-count'] || '0')

    return {
      data: mappedCategories,
      total: totalCount
    }
  }
}
