import { ReadTaskUseCase } from '../../application/read-task/read-task.usecase'
import { ReadTaskRepository } from '../repositories/read-task.repository'
import type { TaskEntity } from '../../domain/entities/task.entity'

/**
 * Controlador para la lectura de tareas
 * Coordina la operación de lectura y la comunicación entre la capa de aplicación y la infraestructura
 * @class ReadTaskController
 */
export class ReadTaskController {
  private readonly repository: ReadTaskRepository
  private readonly readTaskUseCase: ReadTaskUseCase

  /**
   * Constructor del controlador de lectura de tareas
   */
  constructor() {
    this.repository = new ReadTaskRepository()
    this.readTaskUseCase = new ReadTaskUseCase(this.repository)
  }

  /**
   * Obtiene una lista de tareas con paginación y filtros
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por título
   * @param {number} [objectiveId] ID del objetivo para filtrar tareas
   * @returns {Promise<{ data: TaskEntity[]; total: number; }>} Promesa que se resuelve con las tareas y el total
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async getTasks(
    page: number,
    limit: number,
    search?: string,
    objectiveId?: number
  ): Promise<{ data: TaskEntity[]; total: number }> {
    return await this.readTaskUseCase.run(page, limit, search, objectiveId)
  }
}
