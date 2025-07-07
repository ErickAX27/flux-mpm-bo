import type { TaskEntity } from '../../domain/entities/task.entity'
import type { CreateTaskPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para crear una nueva tarea en el sistema
 * @class CreateTaskUseCase
 * @description Maneja la lógica de negocio para la creación de nuevas tareas
 */
export class CreateTaskUseCase {
  /**
   * Constructor del caso de uso
   * @param {CreateTaskPort} repository - Repositorio que implementa el puerto de creación de tareas
   */
  constructor(private readonly repository: CreateTaskPort) {}

  /**
   * Ejecuta el caso de uso para crear una tarea
   * @param {Omit<TaskEntity, 'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'>} data - Datos de la tarea a crear
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea creada
   */
  async run(
    data: Omit<
      TaskEntity,
      'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'
    >
  ): Promise<TaskEntity> {
    return await this.repository.createTask(data)
  }
}
