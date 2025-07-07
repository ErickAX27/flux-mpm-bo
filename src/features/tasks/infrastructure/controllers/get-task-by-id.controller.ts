import { GetTaskByIdUseCase } from '../../application/get-task-by-id/get-task-by-id.usecase'
import { GetTaskByIdRepository } from '../repositories/get-task-by-id.repository'
import type { TaskEntity } from '../../domain/entities/task.entity'

/**
 * Controlador para obtener una tarea por ID
 * Coordina la operación de obtención y la comunicación entre la capa de aplicación y la infraestructura
 * @class GetTaskByIdController
 */
export class GetTaskByIdController {
  private readonly repository: GetTaskByIdRepository
  private readonly getTaskByIdUseCase: GetTaskByIdUseCase

  /**
   * Constructor del controlador de obtención de tareas por ID
   */
  constructor() {
    this.repository = new GetTaskByIdRepository()
    this.getTaskByIdUseCase = new GetTaskByIdUseCase(this.repository)
  }

  /**
   * Obtiene una tarea por ID
   * @param {number} id ID de la tarea a obtener
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea encontrada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async getTaskById(id: number): Promise<TaskEntity> {
    return await this.getTaskByIdUseCase.run(id)
  }
}
