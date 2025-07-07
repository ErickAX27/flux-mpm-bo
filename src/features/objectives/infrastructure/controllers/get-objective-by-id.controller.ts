import { ObjectiveApiRepository } from '../repositories/objective-api.repository'
import type { ObjectiveEntity } from '../../domain/entities/objective.entity'

/**
 * Controlador para obtener un objetivo por ID
 * Coordina la operación de obtención y la comunicación entre la capa de aplicación y la infraestructura
 * @class GetObjectiveByIdController
 */
export class GetObjectiveByIdController {
  private readonly repository: ObjectiveApiRepository

  /**
   * Constructor del controlador de obtención de objetivos por ID
   */
  constructor() {
    this.repository = new ObjectiveApiRepository()
  }

  /**
   * Obtiene un objetivo por ID
   * @param {number} id ID del objetivo a obtener
   * @returns {Promise<ObjectiveEntity>} Promesa que se resuelve con el objetivo encontrado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async getObjectiveById(id: number): Promise<ObjectiveEntity> {
    const objective = await this.repository.getObjectiveById(id)
    if (!objective) {
      throw new Error(`Objective with id ${id} not found`)
    }
    return objective
  }
}
