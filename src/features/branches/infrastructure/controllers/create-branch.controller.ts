import { CreateBranchUseCase } from '../../application/create-branch/create-branch.usecase'
import { CreateBranchRepository } from '../repositories/create-branch.repository'
import type { BranchEntity } from '../../domain/entities/branch.entity'
import type { CreateBranchData } from '../../domain/ports/branch.ports'

/**
 * Controlador para la creación de ramas
 * @class CreateBranchController
 */
export class CreateBranchController {
  private readonly repository: CreateBranchRepository
  private readonly createBranchUseCase: CreateBranchUseCase

  /**
   * Constructor del controlador de creación de ramas
   */
  constructor() {
    this.repository = new CreateBranchRepository()
    this.createBranchUseCase = new CreateBranchUseCase(this.repository)
  }

  /**
   * Crea una nueva rama
   * @param {CreateBranchData} data - Datos de la rama a crear
   * @returns {Promise<BranchEntity>} Rama creada
   */
  public async createBranch(data: CreateBranchData): Promise<BranchEntity> {
    return await this.createBranchUseCase.createBranch(data)
  }
} 
