import type { DeleteBranchPort } from '../../domain/ports/branch.ports'

/**
 * Caso de uso para eliminar ramas
 * @class DeleteBranchUseCase
 */
export class DeleteBranchUseCase {
  /**
   * Constructor del caso de uso
   * @param {DeleteBranchPort} repository - Repositorio que implementa DeleteBranchPort
   */
  constructor(private readonly repository: DeleteBranchPort) {}

  /**
   * Elimina una rama
   * @param {number} id - ID de la rama a eliminar
   * @returns {Promise<void>}
   */
  async deleteBranch(id: number): Promise<void> {
    return await this.repository.deleteBranch(id)
  }
} 
