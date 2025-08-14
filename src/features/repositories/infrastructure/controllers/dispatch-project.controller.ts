import { DispatchProjectUseCase } from '../../application/dispatch-project/dispatch-project.usecase'
import { DispatchProjectRepository } from '../repositories/dispatch-project.repository'
import type { DispatchProjectData } from '../../domain/ports/repository.ports'

/**
 * Controlador para el despacho de proyectos
 * @class DispatchProjectController
 */
export class DispatchProjectController {
  private readonly repository: DispatchProjectRepository
  private readonly dispatchProjectUseCase: DispatchProjectUseCase

  /**
   * Constructor del controlador de despacho de proyectos
   */
  constructor() {
    this.repository = new DispatchProjectRepository()
    this.dispatchProjectUseCase = new DispatchProjectUseCase(this.repository)
  }

  /**
   * Despacha un proyecto a un grupo de GitLab
   * @param {DispatchProjectData} data - Datos del despacho
   * @returns {Promise<void>}
   */
  public async dispatchProject(data: DispatchProjectData): Promise<void> {
    return await this.dispatchProjectUseCase.dispatchProject(data)
  }
} 
