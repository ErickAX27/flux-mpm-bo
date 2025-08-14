import type { 
  GetDeveloperRepositoriesPort, 
  AddDeveloperToRepositoryPort, 
  RemoveDeveloperFromRepositoryPort,
  DeveloperRepository,
  AddDeveloperData
} from '../../domain/ports/repository.ports'

/**
 * Caso de uso para manejar desarrolladores en repositorios
 * @class DeveloperRepositoriesUseCase
 */
export class DeveloperRepositoriesUseCase {
  /**
   * Constructor del caso de uso
   * @param {GetDeveloperRepositoriesPort & AddDeveloperToRepositoryPort & RemoveDeveloperFromRepositoryPort} repository - Repositorio que implementa los puertos de desarrolladores
   */
  constructor(
    private readonly repository: GetDeveloperRepositoriesPort & AddDeveloperToRepositoryPort & RemoveDeveloperFromRepositoryPort
  ) {}

  /**
   * Obtiene los desarrolladores de todos los repositorios
   * @returns {Promise<DeveloperRepository[]>} Lista de desarrolladores en repositorios
   */
  async getDeveloperRepositories(): Promise<DeveloperRepository[]> {
    return await this.repository.getDeveloperRepositories()
  }

  /**
   * Agrega un desarrollador a un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {AddDeveloperData} data - Datos del desarrollador a agregar
   * @returns {Promise<void>}
   */
  async addDeveloperToRepository(repositoryId: number, data: AddDeveloperData): Promise<void> {
    return await this.repository.addDeveloperToRepository(repositoryId, data)
  }

  /**
   * Remueve un desarrollador de un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {number} developerId - ID del desarrollador
   * @returns {Promise<void>}
   */
  async removeDeveloperFromRepository(repositoryId: number, developerId: number): Promise<void> {
    return await this.repository.removeDeveloperFromRepository(repositoryId, developerId)
  }
} 
