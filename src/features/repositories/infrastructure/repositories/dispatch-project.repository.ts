import type { DispatchProjectPort, DispatchProjectData } from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('repositories')

/**
 * Repositorio para despachar proyectos en la API
 * @implements {DispatchProjectPort}
 */
export class DispatchProjectRepository implements DispatchProjectPort {
  /**
   * Despacha un proyecto a un grupo de GitLab
   * @param {DispatchProjectData} data - Datos del despacho
   * @returns {Promise<void>}
   */
  async dispatchProject(data: DispatchProjectData): Promise<void> {
    try {
      await api.post('/dispatch', data)
    } catch (error) {
      console.error('Error dispatching project:', error)
      throw error
    }
  }
} 
