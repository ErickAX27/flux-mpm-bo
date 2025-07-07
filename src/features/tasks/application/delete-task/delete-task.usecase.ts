import type { DeleteTaskPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para eliminar una tarea del sistema
 * @class DeleteTaskUseCase
 * @description Maneja la lógica de negocio para la eliminación de tareas
 */
export class DeleteTaskUseCase {
  /**
   * Constructor del caso de uso
   * @param {DeleteTaskPort} repository - Repositorio que implementa el puerto de eliminación de tareas
   */
  constructor(private readonly repository: DeleteTaskPort) {}

  /**
   * Ejecuta el caso de uso para eliminar una tarea
   * @param {number} id - ID de la tarea a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la tarea es eliminada
   */
  async run(id: number): Promise<void> {
    await this.repository.deleteTask(id)
  }
}
