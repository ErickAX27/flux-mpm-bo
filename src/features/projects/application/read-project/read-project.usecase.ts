import type { ProjectEntity } from '../../domain/entities/project.entity'
import type { ReadProjectPort } from '../../domain/ports/project.ports'

/**
 * Caso de uso para obtener proyectos con paginación y búsqueda
 * @class ReadProjectUseCase
 * @description Maneja la lógica de negocio para la obtención de proyectos con filtros y paginación
 */
export class ReadProjectUseCase {
  /**
   * Constructor del caso de uso
   * @param {ReadProjectPort} repository - Repositorio que implementa el puerto de lectura de proyectos
   */
  constructor(private readonly repository: ReadProjectPort) {}

  /**
   * Ejecuta el caso de uso para obtener proyectos
   * @param {number} page - Número de página actual
   * @param {number} limit - Cantidad de elementos por página
   * @param {string} [search] - Término de búsqueda para filtrar por nombre
   * @returns {Promise<{ data: ProjectEntity[]; total: number; }>} Objeto con la lista de proyectos y el total de registros
   */
  async run(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: ProjectEntity[]; total: number }> {
    return await this.repository.getProjects(page, limit, search)
  }
}
