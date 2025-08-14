import type { SyncBranchesPort, SyncBranchesResponse } from '../../domain/ports/repository.ports'

/**
 * Caso de uso para sincronizar ramas de repositorios
 * @class SyncBranchesUseCase
 */
export class SyncBranchesUseCase {
  /**
   * Constructor del caso de uso
   * @param {SyncBranchesPort} repository - Repositorio que implementa el puerto de sincronización
   */
  constructor(private readonly repository: SyncBranchesPort) {}

  /**
   * Sincroniza las ramas de un repositorio
   * @param {number} id - ID del repositorio
   * @returns {Promise<SyncBranchesResponse>} Respuesta de sincronización
   */
  async syncBranches(id: number): Promise<SyncBranchesResponse> {
    return await this.repository.syncBranches(id)
  }
} 
