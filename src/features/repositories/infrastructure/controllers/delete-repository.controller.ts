import { DeleteRepositoryUseCase } from '../../application/delete-repository/delete-repository.usecase'
import { DeleteRepositoryRepository } from '../repositories/delete-repository.repository'

/**
 * Controlador para la eliminación de repositorios
 * @class DeleteRepositoryController
 */
export class DeleteRepositoryController {
  private readonly repository: DeleteRepositoryRepository
  private readonly deleteRepositoryUseCase: DeleteRepositoryUseCase

  /**
   * Constructor del controlador de eliminación de repositorios
   */
  constructor() {
    this.repository = new DeleteRepositoryRepository()
    this.deleteRepositoryUseCase = new DeleteRepositoryUseCase(this.repository)
  }

  /**
   * Elimina un repositorio
   * @param {number} id - ID del repositorio a eliminar
   * @returns {Promise<void>}
   */
  public async deleteRepository(id: number): Promise<void> {
    return await this.deleteRepositoryUseCase.deleteRepository(id)
  }
} 
