import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

export interface AsanaProject {
  gid: string;
  name: string;
  notes: string;
  color: string | null;
  archived: boolean;
  modifiedAt: string;
}

export interface AsanaProjectsResponse {
  projects: AsanaProject[];
  message: string;
}

/**
 * Repositorio para obtener proyectos de Asana
 * @class GetAsanaProjectsRepository
 */
export class GetAsanaProjectsRepository {
  private readonly api = createAxiosInstance('projects')

  /**
   * Obtiene los proyectos de un workspace de Asana
   * @param {number} workspaceId - ID del workspace de Asana
   * @returns {Promise<AsanaProjectsResponse>} Lista de proyectos de Asana
   */
  async getAsanaProjects(workspaceId: number): Promise<AsanaProjectsResponse> {
    try {
      const response = await this.api.get(`/workspaces/${workspaceId}/asana-projects`)
      return response.data as AsanaProjectsResponse
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } }
      throw new Error(axiosError.response?.data?.message || 'Error al obtener proyectos de Asana')
    }
  }
}
