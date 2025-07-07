import { UpdateTaskUseCase } from '../../application/update-task/update-task.usecase'
import { UpdateTaskRepository } from '../repositories/update-task.repository'
import type { TaskEntity } from '../../domain/entities/task.entity'

/**
 * Controlador para la actualización de tareas
 * Coordina la operación de actualización y la comunicación entre la capa de aplicación y la infraestructura
 * @class UpdateTaskController
 */
export class UpdateTaskController {
  private readonly repository: UpdateTaskRepository
  private readonly updateTaskUseCase: UpdateTaskUseCase

  /**
   * Constructor del controlador de actualización de tareas
   */
  constructor() {
    this.repository = new UpdateTaskRepository()
    this.updateTaskUseCase = new UpdateTaskUseCase(this.repository)
  }

  /**
   * Actualiza una tarea existente
   * @param {number} id ID de la tarea a actualizar
   * @param {Partial<Omit<TaskEntity, 'id' | 'objectiveId' | 'parentTaskId' | 'complexityGrade' | 'developmentLevel' | 'developerId' | 'taskGid' | 'taskCode' | 'estimatedPessimisticMinutes' | 'estimatedOptimisticMinutes' | 'estimatedMinutes' | 'actualMinutes' | 'slackByComplexity' | 'slackByDevelopmentLevel' | 'implementationTimeMinutes' | 'incidentSlack' | 'assignedMinutes' | 'slackPercentageGc' | 'slackPercentageSdl' | 'slackPercentageTotal' | 'assignedActualMinutes' | 'startDate' | 'categories'>>} data Datos de la tarea a actualizar
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea actualizada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async updateTask(
    id: number,
    data: Partial<
      Omit<
        TaskEntity,
        | 'id'
        | 'objectiveId'
        | 'parentTaskId'
        | 'complexityGrade'
        | 'developmentLevel'
        | 'developerId'
        | 'taskGid'
        | 'taskCode'
        | 'estimatedPessimisticMinutes'
        | 'estimatedOptimisticMinutes'
        | 'estimatedMinutes'
        | 'actualMinutes'
        | 'slackByComplexity'
        | 'slackByDevelopmentLevel'
        | 'implementationTimeMinutes'
        | 'incidentSlack'
        | 'assignedMinutes'
        | 'slackPercentageGc'
        | 'slackPercentageSdl'
        | 'slackPercentageTotal'
        | 'assignedActualMinutes'
        | 'startDate'
        | 'categories'
      >
    >
  ): Promise<TaskEntity> {
    return await this.updateTaskUseCase.run(id, data)
  }
}
