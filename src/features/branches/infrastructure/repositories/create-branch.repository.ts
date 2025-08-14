import { BranchEntity } from '../../domain/entities/branch.entity'
import type { CreateBranchPort, CreateBranchData } from '../../domain/ports/branch.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('branches')

/**
 * Repositorio para crear ramas en la API
 * @implements {CreateBranchPort}
 */
export class CreateBranchRepository implements CreateBranchPort {
  /**
   * Crea una nueva rama
   * @param {CreateBranchData} data - Datos de la rama a crear
   * @returns {Promise<BranchEntity>} Rama creada
   */
  async createBranch(data: CreateBranchData): Promise<BranchEntity> {
    const response = await api.post('', data)
    const branch = response.data

    return new BranchEntity(
      branch.id,
      branch.name,
      branch.isDefault === 1,
      branch.isProtected === 1,
      branch.repositoryId,
      branch.taskId,
      branch.gitlabId,
      branch.createdAt,
      branch.updatedAt,
      branch.deletedAt,
      branch.baseBranchId,
      branch.repository,
      branch.task
    )
  }
} 
