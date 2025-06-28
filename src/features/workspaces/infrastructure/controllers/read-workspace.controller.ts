import { ReadWorkspaceRepository } from '../repositories/read-workspace.repository'

/**
 * Controlador para leer workspaces
 * @class ReadWorkspaceController
 */
export class ReadWorkspaceController {
  private repo = new ReadWorkspaceRepository()
  
  /**
   * Obtiene todos los workspaces disponibles
   * @returns {Promise<Array<{ id: number; name: string; description?: string }>>} Lista de workspaces
   */
  async getWorkspaces(): Promise<Array<{ id: number; name: string; description?: string }>> {
    return await this.repo.getWorkspaces()
  }
} 
