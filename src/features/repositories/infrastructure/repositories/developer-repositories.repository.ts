import type { 
  GetDeveloperRepositoriesPort, 
  AddDeveloperToRepositoryPort, 
  RemoveDeveloperFromRepositoryPort,
  DeveloperRepository,
  AddDeveloperData
} from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const developersApi = createAxiosInstance('developers-repositories')
const repositoriesApi = createAxiosInstance('repositories')

/**
 * Repositorio para manejar desarrolladores en repositorios
 * @implements {GetDeveloperRepositoriesPort, AddDeveloperToRepositoryPort, RemoveDeveloperFromRepositoryPort}
 */
export class DeveloperRepositoriesRepository implements 
  GetDeveloperRepositoriesPort, 
  AddDeveloperToRepositoryPort, 
  RemoveDeveloperFromRepositoryPort {
  
  /**
   * Obtiene los desarrolladores de todos los repositorios
   * @returns {Promise<DeveloperRepository[]>} Lista de desarrolladores en repositorios
   */
  async getDeveloperRepositories(): Promise<DeveloperRepository[]> {
    try {
      console.error('--- DEPURACIÓN: Llamando al endpoint developers-repositories ---')
      const response = await developersApi.get('')
      console.error('--- DEPURACIÓN: Respuesta del API ---', response.data)
      return response.data
    } catch (error) {
      console.error('Error fetching developer repositories:', error)
      return []
    }
  }

  /**
   * Agrega un desarrollador a un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {AddDeveloperData} data - Datos del desarrollador a agregar
   * @returns {Promise<void>}
   */
  async addDeveloperToRepository(repositoryId: number, data: AddDeveloperData): Promise<void> {
    try {
      await repositoriesApi.post(`/${repositoryId}/developers`, data)
    } catch (error) {
      console.error('Error adding developer to repository:', error)
      throw error
    }
  }

  /**
   * Remueve un desarrollador de un repositorio
   * @param {number} repositoryId - ID del repositorio
   * @param {number} developerId - ID del desarrollador
   * @returns {Promise<void>}
   */
  async removeDeveloperFromRepository(repositoryId: number, developerId: number): Promise<void> {
    try {
      await repositoriesApi.delete(`/${repositoryId}/developers/${developerId}`)
    } catch (error) {
      console.error('Error removing developer from repository:', error)
      throw error
    }
  }
} 
