import { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { ReadRepositoryPort, GitLabRemoteRepository } from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('repositories')
const gitlabApi = createAxiosInstance('gitlab')

// Interfaz para los datos de la API de repositorios
interface RepositoryApiData {
  id: number
  gitlabId: number
  name: string
  url: string
  description: string
  projectId: number
  groupId: number
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
  project?: {
    id: number
    name: string
    code: string
    preferredGroupId: number | null
  }
  gitlabGroup?: {
    id: number
    name: string
    gitlabId: number
    path: string
  }
}

/**
 * Repositorio para obtener repositorios desde la API
 * @implements {ReadRepositoryPort}
 */
export class ReadRepositoryRepository implements ReadRepositoryPort {
  /**
   * Obtiene los repositorios de un proyecto
   * @param {number} projectId - ID del proyecto
   * @returns {Promise<RepositoryEntity[]>} Lista de repositorios
   */
  async getRepositories(projectId: number): Promise<RepositoryEntity[]> {
    try {
      const response = await api.get(`?projectId=${projectId}`)
      const repositoriesData = response.data

      return repositoriesData.map((repo: RepositoryApiData) => new RepositoryEntity(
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
      ))
    } catch (error) {
      console.error('Error fetching repositories:', error)
      return []
    }
  }

  /**
   * Obtiene los repositorios remotos de GitLab para un grupo
   * @param {number} groupId - ID del grupo de GitLab
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios remotos
   */
  async getGitLabRepositories(groupId: number): Promise<GitLabRemoteRepository[]> {
    try {
      const response = await gitlabApi.get(`/${groupId}/repositories`)
      return response.data
    } catch (error) {
      console.error('Error fetching GitLab repositories:', error)
      return []
    }
  }

  /**
   * Obtiene los repositorios remotos de GitLab para un grupo específico usando el gitlabId
   * @param {number} groupGitlabId - ID del grupo en GitLab (gitlabId)
   * @returns {Promise<GitLabRemoteRepository[]>} Lista de repositorios remotos
   */
  async getGitLabRepositoriesByGroup(groupGitlabId: number): Promise<GitLabRemoteRepository[]> {
    try {
      const response = await gitlabApi.get(`/groups/${groupGitlabId}/repositories`)
      return response.data
    } catch (error) {
      console.error('Error fetching GitLab repositories by group:', error)
      return []
    }
  }
} 
