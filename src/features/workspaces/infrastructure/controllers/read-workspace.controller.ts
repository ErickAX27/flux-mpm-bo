import { ReadWorkspaceRepository } from '../repositories/read-workspace.repository'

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
 * Controlador para leer workspaces
 * @class ReadWorkspaceController
 */
export class ReadWorkspaceController {
  private repo = new ReadWorkspaceRepository()

  /**
   * Obtiene todos los workspaces disponibles
   * @param {number} userId - ID del usuario para filtrar workspaces
   * @returns {Promise<Array<{ id: number; name: string; description?: string }>>} Lista de workspaces
   */
  async getWorkspaces(userId: number): Promise<Array<{ id: number; name: string; description?: string }>> {
    return await this.repo.getWorkspaces(userId)
  }

  /**
   * Crea un nuevo workspace de Asana
   * @param {string} name - Nombre del workspace
   * @param {string} workspaceGid - GID de Asana del workspace
   * @returns {Promise<ApiResponse>} Respuesta de la API
   */
  async createWorkspace(name: string, workspaceGid: string): Promise<ApiResponse> {
    return await this.repo.createWorkspace(name, workspaceGid)
  }

  /**
   * Elimina un workspace de Asana por ID
   * @param {number} id - ID del workspace
   * @returns {Promise<ApiResponse>} Respuesta de la API
   */
  async deleteWorkspace(id: number): Promise<ApiResponse> {
    return await this.repo.deleteWorkspace(id)
  }
}
