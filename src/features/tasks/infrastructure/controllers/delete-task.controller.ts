import { DeleteTaskUseCase } from '../../application/delete-task/delete-task.usecase'
import { DeleteTaskRepository } from '../repositories/delete-task.repository'

/**
 * Controlador para la eliminación de tareas
 * Coordina la operación de eliminación y la comunicación entre la capa de aplicación y la infraestructura
 * @class DeleteTaskController
 */
export class DeleteTaskController {
  private readonly repository: DeleteTaskRepository
  private readonly deleteTaskUseCase: DeleteTaskUseCase

  /**
   * Constructor del controlador de eliminación de tareas
   */
  constructor() {
    this.repository = new DeleteTaskRepository()
    this.deleteTaskUseCase = new DeleteTaskUseCase(this.repository)
  }

  /**
   * Elimina una tarea por ID
   * @param {number} id ID de la tarea a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la tarea es eliminada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async deleteTask(id: number): Promise<void> {
    await this.deleteTaskUseCase.run(id)
  }
}
