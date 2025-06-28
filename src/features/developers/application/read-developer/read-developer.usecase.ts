import type { DeveloperEntity } from '../../domain/entities/developer.entity'
import type { ReadDeveloperPort } from '../../domain/ports/developer.ports'

/**
 * Caso de uso para obtener desarrolladores con paginación y búsqueda
 * @class ReadDeveloperUseCase
 * @description Maneja la lógica de negocio para la obtención de desarrolladores con filtros y paginación
 */
export class ReadDeveloperUseCase {
  /**
   * Constructor del caso de uso
   * @param {ReadDeveloperPort} repository - Repositorio que implementa el puerto de lectura de desarrolladores
   */
  constructor(private readonly repository: ReadDeveloperPort) {}

  /**
   * Ejecuta el caso de uso para obtener desarrolladores
   * @param {number} page - Número de página actual
   * @param {number} limit - Cantidad de elementos por página
   * @param {string} [search] - Término de búsqueda para filtrar por nombre
   * @param {number} [workspaceId] - ID del workspace
   * @returns {Promise<{ data: DeveloperEntity[]; total: number; }>} Objeto con la lista de desarrolladores y el total de registros
   */
  async run(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: DeveloperEntity[]; total: number }> {
    return await this.repository.getDevelopers(page, limit, search, workspaceId)
  }
}
