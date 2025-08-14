import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

const api = createAxiosInstance('workspaces')

// Interfaces para las respuestas de la API
interface WorkspaceResponse {
  id: number
  name: string
  description?: string
  workspaceGid?: string
}

interface ApiResponse {
  success: boolean
  message?: string
  data?: WorkspaceResponse
}

/**
 * Repositorio para leer workspaces
 * @class ReadWorkspaceRepository
 */
export class ReadWorkspaceRepository {
  /**
   * Obtiene todos los workspaces disponibles desde la API
   * @param {number} userId - ID del usuario para filtrar workspaces
   * @returns {Promise<Array<{ id: number; name: string; description?: string }>>} Lista de workspaces del usuario
   */
  async getWorkspaces(userId: number): Promise<Array<{ id: number; name: string; description?: string }>> {
    const response = await api.get('', { params: { userId } })
    return response.data
  }

  /**
   * Crea un nuevo workspace de Asana
   * @param {string} name - Nombre del workspace
   * @param {string} workspaceGid - GID de Asana del workspace
   * @returns {Promise<ApiResponse>} Respuesta de la API
   */
  async createWorkspace(name: string, workspaceGid: string): Promise<ApiResponse> {
    const response = await api.post('', { name, workspaceGid })
    return response.data
  }

  /**
   * Elimina un workspace de Asana por ID
   * @param {number} id - ID del workspace
   * @returns {Promise<ApiResponse>} Respuesta de la API
   */
  async deleteWorkspace(id: number): Promise<ApiResponse> {
    const response = await api.delete(`/${id}`)
    return response.data
  }
}
