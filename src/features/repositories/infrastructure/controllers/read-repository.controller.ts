import { ReadRepositoryUseCase } from '../../application/read-repository/read-repository.usecase'
import { ReadRepositoryRepository } from '../repositories/read-repository.repository'
import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { GitLabRemoteRepository } from '../../domain/ports/repository.ports'

/**
 * Controlador para la lectura de repositorios
 * @class ReadRepositoryController
 */
export class ReadRepositoryController {
  private readonly repository: ReadRepositoryRepository
  private readonly readRepositoryUseCase: ReadRepositoryUseCase

  /**
   * Constructor del controlador de lectura de repositorios
   */
  constructor() {
    this.repository = new ReadRepositoryRepository()
    this.readRepositoryUseCase = new ReadRepositoryUseCase(this.repository)
  }

  /**
   * Obtiene los repositorios de un proyecto
   * @param {number} projectId - ID del proyecto
   * @returns {Promise<RepositoryEntity[]>} Lista de repositorios
   */
  public async getRepositories(projectId: number): Promise<RepositoryEntity[]> {
    return await this.readRepositoryUseCase.getRepositories(projectId)
  }

  /**
   * Obtiene los repositorios remotos de GitLab para un grupo
   * @param {number} groupId - ID del grupo de GitLab
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios remotos
   */
  public async getGitLabRepositories(groupId: number): Promise<GitLabRemoteRepository[]> {
    return await this.readRepositoryUseCase.getGitLabRepositories(groupId)
  }
} 
