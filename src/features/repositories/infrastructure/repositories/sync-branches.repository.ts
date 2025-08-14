import type { SyncBranchesPort, SyncBranchesResponse } from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('repositories')

/**
 * Repositorio para sincronizar ramas de repositorios en la API
 * @implements {SyncBranchesPort}
 */
export class SyncBranchesRepository implements SyncBranchesPort {
  /**
   * Sincroniza las ramas de un repositorio
   * @param {number} id - ID del repositorio
   * @returns {Promise<SyncBranchesResponse>} Respuesta de sincronización
   */
  async syncBranches(id: number): Promise<SyncBranchesResponse> {
    try {
      const response = await api.post(`/${id}/sync-branches`)
      return response.data
    } catch (error) {
      console.error('Error syncing branches:', error)
      throw error
    }
  }
} 
