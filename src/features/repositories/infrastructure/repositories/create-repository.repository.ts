import { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { CreateRepositoryPort, CreateRepositoryData } from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('repositories')

/**
 * Repositorio para crear repositorios en la API
 * @implements {CreateRepositoryPort}
 */
export class CreateRepositoryRepository implements CreateRepositoryPort {
  /**
   * Crea un nuevo repositorio
   * @param {CreateRepositoryData} data - Datos del repositorio a crear
   * @returns {Promise<RepositoryEntity>} Repositorio creado
   */
  async createRepository(data: CreateRepositoryData): Promise<RepositoryEntity> {
    try {
      const response = await api.post('', data)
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
      console.error('Error creating repository:', error)
      throw error
    }
  }
} 
