import type { ObjectiveEntity } from '../../domain/entities/objective.entity'
import type { ObjectiveRepository } from '../../domain/repositories/objective.repository'

/**
 * Caso de uso para crear un nuevo objetivo en el sistema
 * @class CreateObjective
 */
export class CreateObjective {
  /**
   * Constructor del caso de uso
   * @param {ObjectiveRepository} objectiveRepository - Repositorio de objetivos para realizar operaciones de persistencia
   */
  constructor(private readonly objectiveRepository: ObjectiveRepository) {}

  /**
   * Ejecuta la creación de un nuevo objetivo
   * @param {number} projectId - ID del proyecto al que pertenece el objetivo
   * @param {string} name - Nombre del objetivo
   * @param {string} objective - Descripción del objetivo
   * @param {string} [code] - Código opcional del objetivo
   * @returns {Promise<ObjectiveEntity>} El objetivo creado
   */
  async execute(
    projectId: number,
    name: string,
    objective: string,
    code?: string
  ): Promise<ObjectiveEntity> {
    const newObjective = await this.objectiveRepository.createObjective({
      projectId,
      name,
      objective,
      code
    })
    return newObjective
  }
}
