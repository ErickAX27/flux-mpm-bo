import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { ReadRepositoryPort, GitLabRemoteRepository } from '../../domain/ports/repository.ports'

/**
 * Caso de uso para leer repositorios
 * @class ReadRepositoryUseCase
 */
export class ReadRepositoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {ReadRepositoryPort} repository - Repositorio que implementa el puerto de lectura
   */
  constructor(private readonly repository: ReadRepositoryPort) {}

  /**
   * Obtiene los repositorios de un proyecto
   * @param {number} projectId - ID del proyecto
   * @returns {Promise<RepositoryEntity[]>} Lista de repositorios
   */
  async getRepositories(projectId: number): Promise<RepositoryEntity[]> {
    return await this.repository.getRepositories(projectId)
  }

  /**
   * Obtiene los repositorios remotos de GitLab para un grupo
   * @param {number} groupId - ID del grupo de GitLab
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios remotos
   */
  async getGitLabRepositories(groupId: number): Promise<GitLabRemoteRepository[]> {
    return await this.repository.getGitLabRepositories(groupId)
  }
} 
