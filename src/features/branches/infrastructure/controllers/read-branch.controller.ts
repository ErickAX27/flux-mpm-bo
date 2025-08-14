import { ReadBranchUseCase } from '../../application/read-branch/read-branch.usecase'
import { ReadBranchRepository } from '../repositories/read-branch.repository'
import type { BranchEntity } from '../../domain/entities/branch.entity'

/**
 * Controlador para la lectura de ramas
 * @class ReadBranchController
 */
export class ReadBranchController {
  private readonly repository: ReadBranchRepository
  private readonly readBranchUseCase: ReadBranchUseCase

  /**
   * Constructor del controlador de lectura de ramas
   */
  constructor() {
    this.repository = new ReadBranchRepository()
    this.readBranchUseCase = new ReadBranchUseCase(this.repository)
  }

  /**
   * Obtiene las ramas con filtros opcionales
   * @param {number} [repositoryId] - ID del repositorio para filtrar
   * @param {number} [taskId] - ID de la tarea para filtrar
   * @returns {Promise<BranchEntity[]>} Lista de ramas
   */
  public async getBranches(repositoryId?: number, taskId?: number): Promise<BranchEntity[]> {
    return await this.readBranchUseCase.getBranches(repositoryId, taskId)
  }
} 
