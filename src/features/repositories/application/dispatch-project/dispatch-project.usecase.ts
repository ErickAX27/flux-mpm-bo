import type { DispatchProjectPort, DispatchProjectData } from '../../domain/ports/repository.ports'

/**
 * Caso de uso para despachar proyectos
 * @class DispatchProjectUseCase
 */
export class DispatchProjectUseCase {
  /**
   * Constructor del caso de uso
   * @param {DispatchProjectPort} repository - Repositorio que implementa el puerto de despacho
   */
  constructor(private readonly repository: DispatchProjectPort) {}

  /**
   * Despacha un proyecto a un grupo de GitLab
   * @param {DispatchProjectData} data - Datos del despacho
   * @returns {Promise<void>}
   */
  async dispatchProject(data: DispatchProjectData): Promise<void> {
    return await this.repository.dispatchProject(data)
  }
} 
