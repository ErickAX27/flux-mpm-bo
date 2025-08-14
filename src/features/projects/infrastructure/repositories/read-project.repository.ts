import { ProjectEntity } from '../../domain/entities/project.entity'
import type { ReadProjectPort } from '../../domain/ports/project.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('projects')

interface ProjectResponse {
  id: number;
  name: string;
  photo: string | null;
  description: string;
  status: 'analysis' | 'active' | 'pause' | 'finished' | 'cancelled';
  personId: number;
  categoryId: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  code: string;
  uuid: string;
  userId: number;
  projectGid?: string;
  webhookOn?: number | null;
  autoSync?: number | null;
  preferredGroupId?: number | null;
}

interface ProjectParams {
  page: number;
  limit: number;
  search?: string;
  workspaceId?: number;
}

/**
 * Repositorio para obtener proyectos desde la API
 * @implements {ReadProjectPort}
 */
export class ReadProjectRepository implements ReadProjectPort {
  /**
   * Obtiene una lista de proyectos con paginación y filtro por nombre
   * @param {number} page - Página actual
   * @param {number} limit - Cantidad por página
   * @param {string} [search] - Filtro por nombre
   * @param {number} [workspaceId] - ID del workspace
   * @returns {Promise<{ data: ProjectEntity[]; total: number; }>} Proyectos y total
   */
  async getProjects(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: ProjectEntity[]; total: number }> {
    const params: ProjectParams = { page, limit }
    if (search) params.search = search
    if (workspaceId) params.workspaceId = workspaceId
    const response = await api.get('', { params })

    const projectsData = response.data as ProjectResponse[]

    const mappedProjects = projectsData.map(
      (project) =>
        new ProjectEntity(
          project.id,
          project.name,
          project.photo,
          project.description,
          project.status,
          project.personId,
          project.categoryId,
          project.deletedAt,
          project.createdAt,
          project.updatedAt,
          project.code,
          project.uuid,
          project.userId,
          project.projectGid,
          project.webhookOn,
          project.autoSync ?? null,
          project.preferredGroupId ?? null
        )
    )

    const totalCount = parseInt(response.headers['x-total-count'] || '0')

    return {
      data: mappedProjects,
      total: totalCount
    }
  }
}
