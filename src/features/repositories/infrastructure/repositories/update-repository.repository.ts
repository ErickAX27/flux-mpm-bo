import { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { UpdateRepositoryPort, UpdateRepositoryData } from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('repositories')

/**
 * Repositorio para actualizar repositorios en la API
 * @implements {UpdateRepositoryPort}
 */
export class UpdateRepositoryRepository implements UpdateRepositoryPort {
  /**
   * Actualiza un repositorio existente
   * @param {number} id - ID del repositorio a actualizar
   * @param {UpdateRepositoryData} data - Datos del repositorio a actualizar
   * @returns {Promise<RepositoryEntity>} Repositorio actualizado
   */
  async updateRepository(id: number, data: UpdateRepositoryData): Promise<RepositoryEntity> {
    try {
      const response = await api.put(`/${id}`, data)
      const repo = response.data

      return new RepositoryEntity(
        repo.id,
        repo.gitlabId,
        repo.name,
        repo.url,
        repo.description,
        repo.projectId,
        repo.groupId,
        repo.createdAt,
        repo.updatedAt,
        repo.deletedAt,
        repo.project,
        repo.gitlabGroup
      )
    } catch (error) {
      console.error('Error updating repository:', error)
      throw error
    }
  }
} 
