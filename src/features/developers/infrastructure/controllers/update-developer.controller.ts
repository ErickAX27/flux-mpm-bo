import { UpdateDeveloperUseCase } from '../../application/update-developer/update-developer.usecase'
import { UpdateDeveloperRepository } from '../repositories/update-developer.repository'
import type { DeveloperEntity } from '../../domain/entities/developer.entity'

/**
 * Controlador para la actualización de desarrolladores
 * Coordina la operación de actualización y la comunicación entre la capa de aplicación y la infraestructura
 * @class UpdateDeveloperController
 */
export class UpdateDeveloperController {
  private readonly repository: UpdateDeveloperRepository
  private readonly updateDeveloperUseCase: UpdateDeveloperUseCase

  /**
   * Constructor del controlador de actualización de desarrolladores
   */
  constructor() {
    this.repository = new UpdateDeveloperRepository()
    this.updateDeveloperUseCase = new UpdateDeveloperUseCase(this.repository)
  }

  /**
   * Actualiza un desarrollador existente
   * @param {number} id ID del desarrollador a actualizar
   * @param {Partial<Omit<DeveloperEntity, 'id'>>} data Datos a actualizar del desarrollador
   * @returns {Promise<DeveloperEntity>} Promesa que se resuelve con el desarrollador actualizado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async updateDeveloper(
    id: number,
    data: Partial<Omit<DeveloperEntity, 'id'>>
  ): Promise<DeveloperEntity> {
    return await this.updateDeveloperUseCase.run(id, data)
  }
}
