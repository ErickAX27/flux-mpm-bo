import { DeveloperEntity } from '../../domain/entities/developer.entity'
import type { ReadDeveloperPort } from '../../domain/ports/developer.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('developers')

interface DeveloperResponse {
  id: number;
  gitlabUserId: number;
  gitlabAvatar: string;
  personId: number;
  asanaId: string;
  gitlabId: string;
  developmentCategoryId: number | null;
  asanaAccountGid: string | null;
  workspaceId?: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface QueryParams {
  page: number;
  limit: number;
  search?: string;
  workspaceId?: number;
}

/**
 * Repositorio para obtener desarrolladores desde la API
 * @implements {ReadDeveloperPort}
 */
export class ReadDeveloperRepository implements ReadDeveloperPort {
  /**
   * Obtiene una lista de desarrolladores con paginación y filtro por nombre
   * @param {number} page - Página actual
   * @param {number} limit - Cantidad por página
   * @param {string} [search] - Filtro por nombre
   * @param {number} [workspaceId] - ID del workspace
   * @returns {Promise<{ data: DeveloperEntity[]; total: number; }>} Desarrolladores y total
   */
  async getDevelopers(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: DeveloperEntity[]; total: number }> {
    const params: QueryParams = { page, limit }
    if (search) params.search = search
    if (workspaceId) params.workspaceId = workspaceId
    const response = await api.get('', { params })

    const developersData = response.data as DeveloperResponse[]

    const mappedDevelopers = developersData.map(
      (dev) =>
        new DeveloperEntity(
          dev.id,
          dev.gitlabUserId,
          dev.gitlabAvatar,
          dev.personId,
          dev.asanaId,
          dev.gitlabId,
          dev.developmentCategoryId,
          dev.asanaAccountGid,
          dev.workspaceId,
          dev.deletedAt,
          dev.createdAt,
          dev.updatedAt
        )
    )

    const totalCount = parseInt(response.headers['x-total-count'] || '0')

    return {
      data: mappedDevelopers,
      total: totalCount
    }
  }
}
