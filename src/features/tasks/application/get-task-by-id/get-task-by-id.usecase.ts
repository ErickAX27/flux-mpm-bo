import type { TaskEntity } from '../../domain/entities/task.entity'
import type { GetTaskByIdPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para obtener una tarea por ID del sistema
 * @class GetTaskByIdUseCase
 * @description Maneja la lógica de negocio para la obtención de una tarea específica
 */
export class GetTaskByIdUseCase {
  /**
   * Constructor del caso de uso
   * @param {GetTaskByIdPort} repository - Repositorio que implementa el puerto de obtención de tareas por ID
   */
  constructor(private readonly repository: GetTaskByIdPort) {}

  /**
   * Ejecuta el caso de uso para obtener una tarea por ID
   * @param {number} id - ID de la tarea a obtener
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea encontrada
   */
  async run(id: number): Promise<TaskEntity> {
    return await this.repository.getTaskById(id)
  }
}
