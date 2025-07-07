import type { TaskEntity } from '../../domain/entities/task.entity'
import type { ReadTaskPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para obtener tareas del sistema
 * @class ReadTaskUseCase
 * @description Maneja la lógica de negocio para la lectura de tareas
 */
export class ReadTaskUseCase {
  /**
   * Constructor del caso de uso
   * @param {ReadTaskPort} repository - Repositorio que implementa el puerto de lectura de tareas
   */
  constructor(private readonly repository: ReadTaskPort) {}

  /**
   * Ejecuta el caso de uso para obtener tareas
   * @param {number} page - Página actual
   * @param {number} limit - Cantidad por página
   * @param {string} [search] - Filtro por título
   * @param {number} [objectiveId] - ID del objetivo para filtrar tareas
   * @returns {Promise<{ data: TaskEntity[]; total: number; }>} Promesa que se resuelve con las tareas y el total
   */
  async run(
    page: number,
    limit: number,
    search?: string,
    objectiveId?: number
  ): Promise<{ data: TaskEntity[]; total: number }> {
    return await this.repository.getTasks(page, limit, search, objectiveId)
  }
}
