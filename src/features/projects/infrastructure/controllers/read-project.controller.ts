import { ReadProjectUseCase } from '../../application/read-project/read-project.usecase'
import { ReadProjectRepository } from '../repositories/read-project.repository'
import type { ProjectEntity } from '../../domain/entities/project.entity'

/**
 * Controlador para la obtención de proyectos
 * Coordina la operación de lectura y la comunicación entre la capa de aplicación y la infraestructura
 * @class ReadProjectController
 */
export class ReadProjectController {
  private readonly repository: ReadProjectRepository
  private readonly readProjectUseCase: ReadProjectUseCase

  /**
   * Constructor del controlador de lectura de proyectos
   */
  constructor() {
    this.repository = new ReadProjectRepository()
    this.readProjectUseCase = new ReadProjectUseCase(this.repository)
  }

  /**
   * Obtiene proyectos con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] Identificador del workspace
   * @returns {Promise<{ data: ProjectEntity[]; total: number; }>} Proyectos y total
   */
  public async getProjects(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: ProjectEntity[]; total: number }> {
    return await this.repository.getProjects(page, limit, search, workspaceId)
  }
}
