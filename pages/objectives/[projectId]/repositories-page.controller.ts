import { ImportRepositoriesController } from '@/src/features/repositories/infrastructure/controllers/import-repositories.controller'
import { ReadRepositoryController } from '@/src/features/repositories/infrastructure/controllers/read-repository.controller'
import { CreateRepositoryController } from '@/src/features/repositories/infrastructure/controllers/create-repository.controller'
import { UpdateRepositoryController } from '@/src/features/repositories/infrastructure/controllers/update-repository.controller'
import { DeleteRepositoryController } from '@/src/features/repositories/infrastructure/controllers/delete-repository.controller'
import { DispatchProjectController } from '@/src/features/repositories/infrastructure/controllers/dispatch-project.controller'
import { SyncBranchesController } from '@/src/features/repositories/infrastructure/controllers/sync-branches.controller'
import { DeveloperRepositoriesController } from '@/src/features/repositories/infrastructure/controllers/developer-repositories.controller'
import { GitLabPageController } from '@/pages/gitlab/gitlab-page.controller'
import type { RepositoryEntity } from '@/src/features/repositories/domain/entities/repository.entity'
import type { GitLabRemoteRepository, CreateRepositoryData, UpdateRepositoryData, DispatchProjectData, AddDeveloperData } from '@/src/features/repositories/domain/ports/repository.ports'
import type { GitLabGroup } from '@/pages/gitlab/gitlab-page.controller'

export interface Developer {
  id: number
  gitlabUserId: string | null
  gitlabAvatar: string | null
  personId: number
  developmentCategoryId: number
  asanaAccountGid: string | null
  workspaceId: number
  deletedAt: string | null
  createdAt: string
  updatedAt: string
  gitlabId: string
}

// Interfaces para respuestas de sincronización
interface SyncBranchesResponse {
  message: string
  data: {
    synced: number
    created: number
    updated: number
  }
}

// Interfaces para desarrolladores en repositorios
interface DeveloperRepository {
  id: number
  repositoryId: number
  developerId: number
  role: string | null
  deletedAt: string | null
  createdAt: string
  updatedAt: string
  expirationDate: string | null
}

export class RepositoriesPageController {
  private readonly importController: ImportRepositoriesController
  private readonly readController: ReadRepositoryController
  private readonly createRepositoryController: CreateRepositoryController
  private readonly updateRepositoryController: UpdateRepositoryController
  private readonly deleteRepositoryController: DeleteRepositoryController
  private readonly dispatchProjectController: DispatchProjectController
  private readonly syncBranchesController: SyncBranchesController
  private readonly developerRepositoriesController: DeveloperRepositoriesController
  private readonly gitLabPageController: GitLabPageController

  constructor() {
    this.importController = new ImportRepositoriesController()
    this.readController = new ReadRepositoryController()
    this.createRepositoryController = new CreateRepositoryController()
    this.updateRepositoryController = new UpdateRepositoryController()
    this.deleteRepositoryController = new DeleteRepositoryController()
    this.dispatchProjectController = new DispatchProjectController()
    this.syncBranchesController = new SyncBranchesController()
    this.developerRepositoriesController = new DeveloperRepositoriesController()
    this.gitLabPageController = new GitLabPageController()
  }

  /**
   * Obtiene los repositorios de un proyecto
   * @param {number} projectId - ID del proyecto
   * @returns {Promise<RepositoryEntity[]>} Lista de repositorios
   */
  async getRepositories(projectId: number): Promise<RepositoryEntity[]> {
    return await this.readController.getRepositories(projectId)
  }

  /**
   * Obtiene los grupos de GitLab
   * @param {number} workspaceId - ID del workspace
   * @returns {Promise<GitLabGroup[]>} Lista de grupos
   */
  async getGitLabGroups(workspaceId: number): Promise<GitLabGroup[]> {
    return await this.gitLabPageController.getGitLabGroups(workspaceId)
  }

  /**
   * Obtiene los repositorios remotos de GitLab para un grupo
   * @param {number} groupId - ID del grupo de GitLab
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios remotos
   */
  async getGitLabRepositories(groupId: number): Promise<GitLabRemoteRepository[]> {
    return await this.readController.getGitLabRepositories(groupId)
  }

  /**
   * Obtiene los repositorios importables de un grupo de GitLab
   * @param {number} groupGitlabId - ID del grupo en GitLab (gitlabId)
   * @param {number} projectId - ID del proyecto
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios importables
   */
  async getImportableRepositories(groupGitlabId: number, projectId: number): Promise<GitLabRemoteRepository[]> {
    return await this.importController.getImportableRepositories(groupGitlabId, projectId)
  }

  /**
   * Crea un nuevo repositorio
   * @param {CreateRepositoryData} data - Datos del repositorio a crear
   * @returns {Promise<RepositoryEntity>} Repositorio creado
   */
  async createRepository(data: CreateRepositoryData): Promise<RepositoryEntity> {
    return await this.createRepositoryController.createRepository(data)
  }

  /**
   * Actualiza un repositorio existente
   * @param {number} id - ID del repositorio a actualizar
   * @param {UpdateRepositoryData} data - Datos del repositorio a actualizar
   * @returns {Promise<RepositoryEntity>} Repositorio actualizado
   */
  async updateRepository(id: number, data: UpdateRepositoryData): Promise<RepositoryEntity> {
    return await this.updateRepositoryController.updateRepository(id, data)
  }

  /**
   * Elimina un repositorio
   * @param {number} id - ID del repositorio a eliminar
   * @returns {Promise<void>}
   */
  async deleteRepository(id: number): Promise<void> {
    return await this.deleteRepositoryController.deleteRepository(id)
  }

  /**
   * Despacha un proyecto a un grupo de GitLab
   * @param {DispatchProjectData} data - Datos del despacho
   * @returns {Promise<void>}
   */
  async dispatchProject(data: DispatchProjectData): Promise<void> {
    return await this.dispatchProjectController.dispatchProject(data)
  }

  /**
   * Sincroniza las ramas de un repositorio
   * @param {number} id - ID del repositorio
   * @returns {Promise<SyncBranchesResponse>} Respuesta de sincronización
   */
  async syncBranches(id: number): Promise<SyncBranchesResponse> {
    return await this.syncBranchesController.syncBranches(id)
  }

  /**
   * Obtiene los desarrolladores de todos los repositorios
   * @returns {Promise<DeveloperRepository[]>} Lista de desarrolladores en repositorios
   */
  async getDeveloperRepositories(): Promise<DeveloperRepository[]> {
    return await this.developerRepositoriesController.getDeveloperRepositories()
  }

  /**
   * Agrega un desarrollador a un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {AddDeveloperData} data - Datos del desarrollador a agregar
   * @returns {Promise<void>}
   */
  async addDeveloperToRepository(repositoryId: number, data: AddDeveloperData): Promise<void> {
    return await this.developerRepositoriesController.addDeveloperToRepository(repositoryId, data)
  }

  /**
   * Remueve un desarrollador de un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {number} developerId - ID del desarrollador
   * @returns {Promise<void>}
   */
  async removeDeveloperFromRepository(repositoryId: number, developerId: number): Promise<void> {
    return await this.developerRepositoriesController.removeDeveloperFromRepository(repositoryId, developerId)
  }

  /**
   * Importa un repositorio de GitLab
   * @param {GitLabRemoteRepository} remoteRepository - Repositorio remoto a importar
   * @param {number} projectId - ID del proyecto
   * @param {number} groupId - ID del grupo interno
   * @returns {Promise<RepositoryEntity>} Repositorio importado
   */
  async importRepository(
    remoteRepository: GitLabRemoteRepository, 
    projectId: number, 
    groupId: number
  ): Promise<RepositoryEntity> {
    return await this.importController.importRepository(remoteRepository, projectId, groupId)
  }

  /**
   * Importa múltiples repositorios de GitLab
   * @param {GitLabRemoteRepository[]} remoteRepositories - Lista de repositorios a importar
   * @param {number} projectId - ID del proyecto
   * @param {number} groupId - ID del grupo interno
   * @returns {Promise<RepositoryEntity[]>} Lista de repositorios importados
   */
  async importMultipleRepositories(
    remoteRepositories: GitLabRemoteRepository[], 
    projectId: number, 
    groupId: number
  ): Promise<RepositoryEntity[]> {
    return await this.importController.importMultipleRepositories(remoteRepositories, projectId, groupId)
  }
} 
