import type { TaskEntity } from '../../domain/entities/task.entity'
import type { UpdateTaskPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para actualizar una tarea en el sistema
 * @class UpdateTaskUseCase
 * @description Maneja la lógica de negocio para la actualización de tareas
 */
export class UpdateTaskUseCase {
  /**
   * Constructor del caso de uso
   * @param {UpdateTaskPort} repository - Repositorio que implementa el puerto de actualización de tareas
   */
  constructor(private readonly repository: UpdateTaskPort) {}

  /**
   * Ejecuta el caso de uso para actualizar una tarea
   * @param {number} id - ID de la tarea a actualizar
   * @param {Partial<Omit<TaskEntity, 'id' | 'objectiveId' | 'parentTaskId' | 'complexityGrade' | 'developmentLevel' | 'developerId' | 'taskGid' | 'taskCode' | 'estimatedPessimisticMinutes' | 'estimatedOptimisticMinutes' | 'estimatedMinutes' | 'actualMinutes' | 'slackByComplexity' | 'slackByDevelopmentLevel' | 'implementationTimeMinutes' | 'incidentSlack' | 'assignedMinutes' | 'slackPercentageGc' | 'slackPercentageSdl' | 'slackPercentageTotal' | 'assignedActualMinutes' | 'startDate' | 'categories'>>} data - Datos de la tarea a actualizar
   * @returns {Promise<TaskEntity>} Promesa que se resuelve con la tarea actualizada
   */
  async run(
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
    return await this.repository.updateTask(id, data)
  }
}
