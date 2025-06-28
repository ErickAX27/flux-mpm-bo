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

interface CategoryParams {
  page: number;
  limit: number;
  search?: string;
  workspaceId?: number;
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
   * @param {number} [workspaceId] - ID del workspace
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Categorías y total
   */
  async getCategories(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: CategoryEntity[]; total: number }> {
    const params: CategoryParams = { page, limit }
    if (search) params.search = search
    if (workspaceId) params.workspaceId = workspaceId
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
