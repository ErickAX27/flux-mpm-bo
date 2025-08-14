import type { BranchEntity } from '../../domain/entities/branch.entity'
import type { CreateBranchData, CreateBranchPort } from '../../domain/ports/branch.ports'

/**
 * Caso de uso para crear ramas
 * @class CreateBranchUseCase
 */
export class CreateBranchUseCase {
  /**
   * Constructor del caso de uso
   * @param {CreateBranchPort} repository - Repositorio que implementa CreateBranchPort
   */
  constructor(private readonly repository: CreateBranchPort) {}

  /**
   * Crea una nueva rama
   * @param {CreateBranchData} data - Datos de la rama a crear
   * @returns {Promise<BranchEntity>} Rama creada
   */
  async createBranch(data: CreateBranchData): Promise<BranchEntity> {
    return await this.repository.createBranch(data)
  }
} 
