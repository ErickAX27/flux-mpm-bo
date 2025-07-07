import { CreateTaskUseCase } from '../../application/create-task/create-task.usecase'
import { CreateTaskRepository } from '../repositories/create-task.repository'
import type { TaskEntity } from '../../domain/entities/task.entity'

/**
 * Controlador para la creación de tareas
 * Coordina la operación de creación y la comunicación entre la capa de aplicación y la infraestructura
 * @class CreateTaskController
 */
export class CreateTaskController {
  private readonly repository: CreateTaskRepository
  private readonly createTaskUseCase: CreateTaskUseCase

  /**
   * Constructor del controlador de creación de tareas
   */
  constructor() {
    this.repository = new CreateTaskRepository()
    this.createTaskUseCase = new CreateTaskUseCase(this.repository)
  }

  /**
   * Crea una nueva tarea
   * @param {Omit<TaskEntity, 'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'>} data Datos de la tarea a crear
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea creada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async createTask(
    data: Omit<
      TaskEntity,
      'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'
    >
  ): Promise<TaskEntity> {
    return await this.createTaskUseCase.run(data)
  }
}
