import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

const api = createAxiosInstance('workspaces')

/**
 * Repositorio para leer workspaces
 * @class ReadWorkspaceRepository
 */
export class ReadWorkspaceRepository {
  /**
   * Obtiene todos los workspaces disponibles desde la API
   * @returns {Promise<Array<{ id: number; name: string; description?: string }>>} Lista de workspaces
   */
  async getWorkspaces(): Promise<Array<{ id: number; name: string; description?: string }>> {
    const response = await api.get('')
    return response.data
  }
} 
