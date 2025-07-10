import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

export interface AsanaTeam {
  gid: string;
  name: string;
}

export interface AsanaTeamsResponse {
  teams: AsanaTeam[];
  workspaceId: string;
  workspaceGid: string;
  workspaceName: string;
  isOrganization: boolean;
  totalTeams: number;
}

/**
 * Repositorio para obtener teams de Asana
 * @class GetAsanaTeamsRepository
 */
export class GetAsanaTeamsRepository {
  private readonly api = createAxiosInstance('asana')

  /**
   * Obtiene los teams de un workspace de Asana
   * @param {number} workspaceId - ID del workspace de Asana
   * @returns {Promise<AsanaTeamsResponse>} Lista de teams de Asana
   */
  async getAsanaTeams(workspaceId: number): Promise<AsanaTeamsResponse> {
    try {
      const response = await this.api.get(`/${workspaceId}/teams`)
      return response.data as AsanaTeamsResponse
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } }
      throw new Error(axiosError.response?.data?.message || 'Error al obtener teams de Asana')
    }
  }
} 
