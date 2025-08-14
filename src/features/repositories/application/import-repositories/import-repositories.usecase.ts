import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { GitLabRemoteRepository, CreateRepositoryData } from '../../domain/ports/repository.ports'

// Interfaz para el repositorio que implementa los métodos necesarios
interface ImportRepositoryPort {
  getGitLabRepositoriesByGroup(groupGitlabId: number): Promise<GitLabRemoteRepository[]>
  getRepositories(projectId: number): Promise<RepositoryEntity[]>
  createRepository(data: CreateRepositoryData): Promise<RepositoryEntity>
}

/**
 * Caso de uso para importar repositorios de GitLab
 * @class ImportRepositoriesUseCase
 */
export class ImportRepositoriesUseCase {
  /**
   * Constructor del caso de uso
   * @param {ImportRepositoryPort} repository - Repositorio que implementa los puertos necesarios
   */
  constructor(private readonly repository: ImportRepositoryPort) {}

  /**
   * Obtiene los repositorios de GitLab para un grupo y filtra los que ya existen
   * @param {number} groupGitlabId - ID del grupo en GitLab (no el ID interno)
   * @param {number} projectId - ID del proyecto para filtrar repositorios existentes
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios remotos que no existen
   */
  async getImportableRepositories(groupGitlabId: number, projectId: number): Promise<GitLabRemoteRepository[]> {
    // Obtener repositorios remotos de GitLab
    const remoteRepositories = await this.repository.getGitLabRepositoriesByGroup(groupGitlabId)
    
    // Obtener repositorios existentes en la base de datos
    const existingRepositories = await this.repository.getRepositories(projectId)
    
    // Crear un Set con los gitlabId de repositorios existentes para búsqueda eficiente
    const existingGitlabIds = new Set(existingRepositories.map(repo => repo.gitlabId))
    
    // Filtrar solo los repositorios que no existen en la base de datos
    const importableRepositories = remoteRepositories.filter(
      (remoteRepo: GitLabRemoteRepository) => !existingGitlabIds.has(remoteRepo.id)
    )
    
    return importableRepositories
  }

  /**
   * Importa un repositorio de GitLab a la base de datos
   * @param {GitLabRemoteRepository} remoteRepository - Repositorio remoto a importar
   * @param {number} projectId - ID del proyecto al que pertenecerá
   * @param {number} groupId - ID del grupo interno
   * @returns {Promise<RepositoryEntity>} Repositorio importado
   */
  async importRepository(
    remoteRepository: GitLabRemoteRepository, 
    projectId: number, 
    groupId: number
  ): Promise<RepositoryEntity> {
    return await this.repository.createRepository({
      name: remoteRepository.name,
      description: remoteRepository.description,
      projectId,
      groupId,
      gitlabId: remoteRepository.id,
      url: remoteRepository.httpUrlToRepo
    })
  }
} 
