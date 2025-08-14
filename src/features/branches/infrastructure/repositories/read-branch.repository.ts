import { BranchEntity } from '../../domain/entities/branch.entity'
import type { ReadBranchPort } from '../../domain/ports/branch.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('branches')

// Interfaces para los datos de la API
interface BranchApiData {
  id: number
  name: string
  isDefault: number
  isProtected: number
  repositoryId: number
  taskId: number
  gitlabId: number | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
  baseBranchId?: number | null
  repository?: {
    id: number
    name: string
    gitlabId: number
  }
  task?: {
    id: number
    taskCode: string
    taskTitle: string
  }
}

interface ApiParams {
  repositoryId?: number
  taskId?: number
}

/**
 * Repositorio para obtener ramas desde la API
 * @implements {ReadBranchPort}
 */
export class ReadBranchRepository implements ReadBranchPort {
  /**
   * Obtiene las ramas con filtros opcionales
   * @param {number} [repositoryId] - ID del repositorio para filtrar
   * @param {number} [taskId] - ID de la tarea para filtrar
   * @returns {Promise<BranchEntity[]>} Lista de ramas
   */
  async getBranches(repositoryId?: number, taskId?: number): Promise<BranchEntity[]> {
    try {
      const params: ApiParams = {}
      if (repositoryId) params.repositoryId = repositoryId
      if (taskId) params.taskId = taskId

      const response = await api.get('', { params })
      const branchesData = response.data

      return branchesData.map((branch: BranchApiData) => new BranchEntity(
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
      ))
    } catch (error) {
      console.error('Error fetching branches:', error)
      return []
    }
  }
} 
