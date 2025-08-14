import type { BranchEntity } from '../../domain/entities/branch.entity'
import type { ReadBranchPort } from '../../domain/ports/branch.ports'

/**
 * Caso de uso para leer ramas
 * @class ReadBranchUseCase
 */
export class ReadBranchUseCase {
  /**
   * Constructor del caso de uso
   * @param {ReadBranchPort} repository - Repositorio que implementa ReadBranchPort
   */
  constructor(private readonly repository: ReadBranchPort) {}

  /**
   * Obtiene las ramas
   * @param {number} [repositoryId] - ID del repositorio (opcional)
   * @param {number} [taskId] - ID de la tarea (opcional)
   * @returns {Promise<BranchEntity[]>} Lista de ramas
   */
  async getBranches(repositoryId?: number, taskId?: number): Promise<BranchEntity[]> {
    return await this.repository.getBranches(repositoryId, taskId)
  }
} 
