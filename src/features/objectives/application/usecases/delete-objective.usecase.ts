import type { ObjectiveRepository } from '../../domain/repositories/objective.repository'

/**
 * Caso de uso para eliminar un objetivo del sistema
 * @class DeleteObjective
 */
export class DeleteObjective {
  /**
   * Constructor del caso de uso
   * @param {ObjectiveRepository} objectiveRepository - Repositorio de objetivos para realizar operaciones de persistencia
   */
  constructor(private readonly objectiveRepository: ObjectiveRepository) {}

  /**
   * Ejecuta la eliminación de un objetivo
   * @param {number} id - ID del objetivo a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando el objetivo ha sido eliminado
   */
  async execute(id: number): Promise<void> {
    return this.objectiveRepository.deleteObjective(id)
  }
}
