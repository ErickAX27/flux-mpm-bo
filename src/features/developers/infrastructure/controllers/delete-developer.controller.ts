import { DeleteDeveloperUseCase } from '../../application/delete-developer/delete-developer.usecase'
import { DeleteDeveloperRepository } from '../repositories/delete-developer.repository'

/**
 * Controlador para la eliminación de desarrolladores
 * Coordina la operación de eliminación y la comunicación entre la capa de aplicación y la infraestructura
 * @class DeleteDeveloperController
 */
export class DeleteDeveloperController {
  private readonly repository: DeleteDeveloperRepository
  private readonly deleteDeveloperUseCase: DeleteDeveloperUseCase

  /**
   * Constructor del controlador de eliminación de desarrolladores
   */
  constructor() {
    this.repository = new DeleteDeveloperRepository()
    this.deleteDeveloperUseCase = new DeleteDeveloperUseCase(this.repository)
  }

  /**
   * Elimina un desarrollador por ID
   * @param {number} id ID del desarrollador a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async deleteDeveloper(id: number): Promise<void> {
    await this.deleteDeveloperUseCase.run(id)
  }
}
