import type { ObjectiveEntity } from '../../domain/entities/objective.entity'
import type { ObjectiveRepository } from '../../domain/repositories/objective.repository'

/**
 * Caso de uso para actualizar un objetivo existente
 * @class UpdateObjective
 */
export class UpdateObjective {
  /**
   * Constructor del caso de uso
   * @param {ObjectiveRepository} objectiveRepository - Repositorio de objetivos para realizar operaciones de persistencia
   */
  constructor(private readonly objectiveRepository: ObjectiveRepository) {}

  /**
   * Ejecuta la actualización de un objetivo
   * @param {number} id - ID del objetivo a actualizar
   * @param {Partial<ObjectiveEntity>} objectiveData - Datos actualizados del objetivo
   * @returns {Promise<ObjectiveEntity>} El objetivo actualizado
   */
  async execute(id: number, objectiveData: Partial<ObjectiveEntity>): Promise<ObjectiveEntity> {
    return this.objectiveRepository.updateObjective(id, objectiveData)
  }
}
