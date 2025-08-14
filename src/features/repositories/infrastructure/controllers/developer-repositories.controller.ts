import { DeveloperRepositoriesUseCase } from '../../application/developer-repositories/developer-repositories.usecase'
import { DeveloperRepositoriesRepository } from '../repositories/developer-repositories.repository'
import type { DeveloperRepository, AddDeveloperData } from '../../domain/ports/repository.ports'

/**
 * Controlador para manejar desarrolladores en repositorios
 * @class DeveloperRepositoriesController
 */
export class DeveloperRepositoriesController {
  private readonly repository: DeveloperRepositoriesRepository
  private readonly developerRepositoriesUseCase: DeveloperRepositoriesUseCase

  /**
   * Constructor del controlador de desarrolladores en repositorios
   */
  constructor() {
    this.repository = new DeveloperRepositoriesRepository()
    this.developerRepositoriesUseCase = new DeveloperRepositoriesUseCase(this.repository)
  }

  /**
   * Obtiene los desarrolladores de todos los repositorios
   * @returns {Promise<DeveloperRepository[]>} Lista de desarrolladores en repositorios
   */
  public async getDeveloperRepositories(): Promise<DeveloperRepository[]> {
    return await this.developerRepositoriesUseCase.getDeveloperRepositories()
  }

  /**
   * Agrega un desarrollador a un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {AddDeveloperData} data - Datos del desarrollador a agregar
   * @returns {Promise<void>}
   */
  public async addDeveloperToRepository(repositoryId: number, data: AddDeveloperData): Promise<void> {
    return await this.developerRepositoriesUseCase.addDeveloperToRepository(repositoryId, data)
  }

  /**
   * Remueve un desarrollador de un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {number} developerId - ID del desarrollador
   * @returns {Promise<void>}
   */
  public async removeDeveloperFromRepository(repositoryId: number, developerId: number): Promise<void> {
    return await this.developerRepositoriesUseCase.removeDeveloperFromRepository(repositoryId, developerId)
  }
} 
