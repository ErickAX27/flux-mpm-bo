import { ReadDeveloperUseCase } from '../../application/read-developer/read-developer.usecase'
import { ReadDeveloperRepository } from '../repositories/read-developer.repository'
import type { DeveloperEntity } from '../../domain/entities/developer.entity'

/**
 * Controlador para la obtención de desarrolladores
 * Coordina la operación de lectura y la comunicación entre la capa de aplicación y la infraestructura
 * @class ReadDeveloperController
 */
export class ReadDeveloperController {
  private readonly repository: ReadDeveloperRepository
  private readonly readDeveloperUseCase: ReadDeveloperUseCase

  /**
   * Constructor del controlador de lectura de desarrolladores
   */
  constructor() {
    this.repository = new ReadDeveloperRepository()
    this.readDeveloperUseCase = new ReadDeveloperUseCase(this.repository)
  }

  /**
   * Obtiene desarrolladores con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<{ data: DeveloperEntity[]; total: number; }>} Desarrolladores y total
   */
  public async getDevelopers(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: DeveloperEntity[]; total: number }> {
    return await this.repository.getDevelopers(page, limit, search, workspaceId)
  }
}
