import type { DeleteBranchPort } from '../../domain/ports/branch.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('branches')

/**
 * Repositorio para eliminar ramas en la API
 * @implements {DeleteBranchPort}
 */
export class DeleteBranchRepository implements DeleteBranchPort {
  /**
   * Elimina una rama por ID
   * @param {number} id - ID de la rama a eliminar
   * @returns {Promise<void>}
   */
  async deleteBranch(id: number): Promise<void> {
    await api.delete(`/${id}`)
  }
} 
