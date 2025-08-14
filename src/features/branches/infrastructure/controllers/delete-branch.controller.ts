import { DeleteBranchUseCase } from '../../application/delete-branch/delete-branch.usecase'
import { DeleteBranchRepository } from '../repositories/delete-branch.repository'

/**
 * Controlador para la eliminación de ramas
 * @class DeleteBranchController
 */
export class DeleteBranchController {
  private readonly repository: DeleteBranchRepository
  private readonly deleteBranchUseCase: DeleteBranchUseCase

  /**
   * Constructor del controlador de eliminación de ramas
   */
  constructor() {
    this.repository = new DeleteBranchRepository()
    this.deleteBranchUseCase = new DeleteBranchUseCase(this.repository)
  }

  /**
   * Elimina una rama por ID
   * @param {number} id - ID de la rama a eliminar
   * @returns {Promise<void>}
   */
  public async deleteBranch(id: number): Promise<void> {
    await this.deleteBranchUseCase.deleteBranch(id)
  }
} 
