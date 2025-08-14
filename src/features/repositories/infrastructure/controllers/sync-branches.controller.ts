import { SyncBranchesUseCase } from '../../application/sync-branches/sync-branches.usecase'
import { SyncBranchesRepository } from '../repositories/sync-branches.repository'
import type { SyncBranchesResponse } from '../../domain/ports/repository.ports'

/**
 * Controlador para la sincronización de ramas
 * @class SyncBranchesController
 */
export class SyncBranchesController {
  private readonly repository: SyncBranchesRepository
  private readonly syncBranchesUseCase: SyncBranchesUseCase

  /**
   * Constructor del controlador de sincronización de ramas
   */
  constructor() {
    this.repository = new SyncBranchesRepository()
    this.syncBranchesUseCase = new SyncBranchesUseCase(this.repository)
  }

  /**
   * Sincroniza las ramas de un repositorio
   * @param {number} id - ID del repositorio
   * @returns {Promise<SyncBranchesResponse>} Respuesta de sincronización
   */
  public async syncBranches(id: number): Promise<SyncBranchesResponse> {
    return await this.syncBranchesUseCase.syncBranches(id)
  }
} 
