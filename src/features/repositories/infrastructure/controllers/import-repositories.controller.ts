import { ImportRepositoriesUseCase } from '../../application/import-repositories/import-repositories.usecase'
import { ReadRepositoryRepository } from '../repositories/read-repository.repository'
import { CreateRepositoryRepository } from '../repositories/create-repository.repository'
import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { GitLabRemoteRepository } from '../../domain/ports/repository.ports'

/**
 * Controlador para la importación de repositorios de GitLab
 * @class ImportRepositoriesController
 */
export class ImportRepositoriesController {
  private readonly readRepository: ReadRepositoryRepository
  private readonly createRepository: CreateRepositoryRepository
  private readonly importRepositoriesUseCase: ImportRepositoriesUseCase

  /**
   * Constructor del controlador de importación de repositorios
   */
  constructor() {
    this.readRepository = new ReadRepositoryRepository()
    this.createRepository = new CreateRepositoryRepository()
    
    // Crear un objeto que combine ambos repositorios para el caso de uso
    const combinedRepository = {
      getGitLabRepositoriesByGroup: this.readRepository.getGitLabRepositoriesByGroup.bind(this.readRepository),
      getRepositories: this.readRepository.getRepositories.bind(this.readRepository),
      createRepository: this.createRepository.createRepository.bind(this.createRepository)
    }
    
    this.importRepositoriesUseCase = new ImportRepositoriesUseCase(combinedRepository)
  }

  /**
   * Obtiene los repositorios importables de un grupo de GitLab
   * @param {number} groupGitlabId - ID del grupo en GitLab (gitlabId)
   * @param {number} projectId - ID del proyecto para filtrar repositorios existentes
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios que se pueden importar
   */
  public async getImportableRepositories(groupGitlabId: number, projectId: number): Promise<GitLabRemoteRepository[]> {
    return await this.importRepositoriesUseCase.getImportableRepositories(groupGitlabId, projectId)
  }

  /**
   * Importa un repositorio de GitLab a la base de datos
   * @param {GitLabRemoteRepository} remoteRepository - Repositorio remoto a importar
   * @param {number} projectId - ID del proyecto al que pertenecerá
   * @param {number} groupId - ID del grupo interno
   * @returns {Promise<RepositoryEntity>} Repositorio importado
   */
  public async importRepository(
    remoteRepository: GitLabRemoteRepository, 
    projectId: number, 
    groupId: number
  ): Promise<RepositoryEntity> {
    return await this.importRepositoriesUseCase.importRepository(remoteRepository, projectId, groupId)
  }

  /**
   * Importa múltiples repositorios de GitLab
   * @param {GitLabRemoteRepository[]} remoteRepositories - Lista de repositorios a importar
   * @param {number} projectId - ID del proyecto al que pertenecerán
   * @param {number} groupId - ID del grupo interno
   * @returns {Promise<RepositoryEntity[]>} Lista de repositorios importados
   */
  public async importMultipleRepositories(
    remoteRepositories: GitLabRemoteRepository[], 
    projectId: number, 
    groupId: number
  ): Promise<RepositoryEntity[]> {
    const importedRepositories: RepositoryEntity[] = []
    
    for (const remoteRepository of remoteRepositories) {
      try {
        const importedRepository = await this.importRepository(remoteRepository, projectId, groupId)
        importedRepositories.push(importedRepository)
      } catch (error) {
        console.error(`Error importing repository ${remoteRepository.name}:`, error)
        // Continuar con el siguiente repositorio
      }
    }
    
    return importedRepositories
  }
} 
