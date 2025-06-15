import type { ObjectiveEntity } from '../../domain/entities/objective.entity'
import type { ObjectiveRepository } from '../../domain/repositories/objective.repository'

/**
 * Caso de uso para obtener un objetivo por su ID
 * @class GetObjectiveById
 */
export class GetObjectiveById {
  /**
   * Constructor del caso de uso
   * @param {ObjectiveRepository} objectiveRepository - Repositorio de objetivos para realizar operaciones de persistencia
   */
  constructor(private readonly objectiveRepository: ObjectiveRepository) {}

  /**
   * Ejecuta la búsqueda de un objetivo por su ID
   * @param {number} id - ID del objetivo a buscar
   * @returns {Promise<ObjectiveEntity | null>} El objetivo encontrado o null si no existe
   */
  async execute(id: number): Promise<ObjectiveEntity | null> {
    return this.objectiveRepository.getObjectiveById(id)
  }
}
