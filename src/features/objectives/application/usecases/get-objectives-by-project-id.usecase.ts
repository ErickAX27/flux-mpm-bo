import type { ObjectiveEntity } from '../../domain/entities/objective.entity'
import type { ObjectiveRepository } from '../../domain/repositories/objective.repository'

/**
 * Caso de uso para obtener todos los objetivos de un proyecto específico
 * @class GetObjectivesByProjectId
 */
export class GetObjectivesByProjectId {
  /**
   * Constructor del caso de uso
   * @param {ObjectiveRepository} objectiveRepository - Repositorio de objetivos para realizar operaciones de persistencia
   */
  constructor(private readonly objectiveRepository: ObjectiveRepository) {}

  /**
   * Ejecuta la búsqueda de objetivos por ID de proyecto
   * @param {number} projectId - ID del proyecto del cual obtener los objetivos
   * @returns {Promise<ObjectiveEntity[]>} Lista de objetivos del proyecto
   */
  async execute(projectId: number): Promise<ObjectiveEntity[]> {
    return this.objectiveRepository.getObjectivesByProjectId(projectId)
  }
}
