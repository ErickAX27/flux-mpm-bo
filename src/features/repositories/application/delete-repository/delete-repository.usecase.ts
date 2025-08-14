import type { DeleteRepositoryPort } from '../../domain/ports/repository.ports'

/**
 * Caso de uso para eliminar repositorios
 * @class DeleteRepositoryUseCase
 */
export class DeleteRepositoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {DeleteRepositoryPort} repository - Repositorio que implementa el puerto de eliminación
   */
  constructor(private readonly repository: DeleteRepositoryPort) {}

  /**
   * Elimina un repositorio
   * @param {number} id - ID del repositorio a eliminar
   * @returns {Promise<void>}
   */
  async deleteRepository(id: number): Promise<void> {
    return await this.repository.deleteRepository(id)
  }
} 
